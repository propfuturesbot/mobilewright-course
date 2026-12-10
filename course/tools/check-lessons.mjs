#!/usr/bin/env node
// Checks every lesson folder against the course's lesson format (course/LESSON-FORMAT.md).
// The rule this exists for: no code appears on screen without narration that says
// what it does AND why. It also checks that on-screen code is the code we test.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../lessons/', import.meta.url).pathname;
const squash = (s) => s.replace(/\s+/g, ' ').trim();
let problems = 0;
let checked = 0;

const fail = (lesson, message) => {
  problems++;
  console.log(`  ✗ ${lesson}: ${message}`);
};

// The video-production format (course/production/WRITER.md): opener.md or concept.md, plus for demo lectures an
// IDE script in course/video/lectures/<id>-code/spec.json. When a folder has it, it replaces the old script.md.
const video = new URL('../video/lectures/', import.meta.url).pathname;
const repo = new URL('../../', import.meta.url).pathname;
const GOODBYE = "Thanks for watching, and I'll see you in the next one.";
const checkKit = (lesson, dir) => {
  const kind = existsSync(join(dir, 'concept.md')) ? 'concept' : 'opener';
  const text = readFileSync(join(dir, `${kind}.md`), 'utf8');
  const scenes = text.match(/^\s*\d+\s*\(.+?\):\s*".+"\s*$/gm) ?? [];
  if (scenes.length < 3) fail(lesson, `${kind}.md needs at least 3 scenes like: 1 (visual): "narration"`);
  if (kind === 'concept' && /thanks for watching/i.test(text)) fail(lesson, 'concept.md must not say goodbye: CourseSmith\'s closing card does');
  const id = lesson.slice(0, 5);
  const specs = existsSync(video) ? readdirSync(video).filter((d) => d.startsWith(id) && d.endsWith('-code')) : [];
  if (kind === 'opener' && specs.length === 0) fail(lesson, `an opener needs course/video/lectures/${id}-code/spec.json`);
  specs.forEach((d, i) => {
    const sp = join(video, d, 'spec.json');
    if (!existsSync(sp)) return;
    const spec = JSON.parse(readFileSync(sp, 'utf8'));
    const code = spec.code_from && existsSync(join(repo, spec.code_from)) ? readFileSync(join(repo, spec.code_from), 'utf8') : null;
    if (spec.code_from && code === null) fail(lesson, `${d}: code_from ${spec.code_from} not found`);
    (code ?? '').split('\n').forEach((l, n) => { if (l.length > 68) fail(lesson, `${d}: line ${n + 1} is ${l.length} chars (max 68)`); });
    for (const s of spec.steps) {
      if (!s.say || s.say.split(/\s+/).length < 4) fail(lesson, `${d}: step ${s.id} has no real narration (silent code)`);
      if (s.kind === 'run' && s.run && !(spec.recordings ?? {})[s.run]) fail(lesson, `${d}: run "${s.run}" has no recordings entry`);
    }
    const last = i === specs.length - 1;
    const outro = spec.steps.find((s) => s.kind === 'outro');
    if (last && (!outro || !outro.say.trim().endsWith(GOODBYE))) fail(lesson, `${d}: the outro must end with "${GOODBYE}"`);
  });
};

for (const lesson of readdirSync(root).sort()) {
  const dir = join(root, lesson);
  if (!statSync(dir).isDirectory()) continue;
  if (existsSync(join(dir, 'opener.md')) || existsSync(join(dir, 'concept.md'))) {
    checked++;
    checkKit(lesson, dir);
    continue;
  }
  const scriptPath = join(dir, 'script.md');
  if (!existsSync(scriptPath)) {
    fail(lesson, 'missing script.md');
    continue;
  }
  checked++;
  const script = readFileSync(scriptPath, 'utf8');

  for (const field of ['Goal', 'Analogy', 'Type']) {
    if (!new RegExp(`^- \\*\\*${field}:\\*\\* \\S`, 'm').test(script)) fail(lesson, `header is missing "${field}"`);
  }
  for (const heading of ['## Hook', '## Remember']) {
    if (!script.includes(heading)) fail(lesson, `missing "${heading}" section`);
  }
  const remember = script.split('## Remember')[1] ?? '';
  const points = remember.split('\n## ')[0].split('\n').filter((l) => l.startsWith('- ')).length;
  if (points < 2 || points > 4) fail(lesson, `"Remember" needs 2 to 4 points, found ${points}`);

  // Every "## Chunk" must have code, then SAY and WHY.
  const chunks = script.split(/^## Chunk.*$/m).slice(1).map((c) => c.split(/^## /m)[0]);
  const isConcept = /^- \*\*Type:\*\* concept/m.test(script);
  const slides = script.split(/^## Slide.*$/m).slice(1).map((c) => c.split(/^## /m)[0]);
  if (isConcept && slides.length === 0) fail(lesson, 'a concept lesson needs at least one "## Slide"');
  slides.forEach((slide, i) => {
    if (!/^- \*\*Image:\*\* \S/m.test(slide)) fail(lesson, `slide ${i + 1} has no "- **Image:**" line`);
    if (!/^\*\*SAY:\*\* \S/m.test(slide)) fail(lesson, `slide ${i + 1} has no SAY line`);
  });
  if (!isConcept && chunks.length === 0) fail(lesson, 'a demo lesson needs at least one "## Chunk"');

  const specPath = join(dir, 'test.spec.ts');
  const spec = existsSync(specPath) ? squash(readFileSync(specPath, 'utf8')) : null;
  if (!isConcept && spec === null) fail(lesson, 'a demo lesson needs test.spec.ts');

  chunks.forEach((chunk, i) => {
    const n = i + 1;
    const code = chunk.match(/```[a-z]*\n([\s\S]*?)```/);
    if (!code) return fail(lesson, `chunk ${n} has no code block`);
    for (const tag of ['SAY', 'WHY']) {
      const line = chunk.match(new RegExp(`^\\*\\*${tag}:\\*\\* (.+)$`, 'm'));
      if (!line) fail(lesson, `chunk ${n} has no ${tag} line (silent code)`);
      else if (line[1].split(/\s+/).length < 8) fail(lesson, `chunk ${n} ${tag} is too short to teach anything`);
    }
    // Code shown on screen must be in the tested file, unless the chunk says it is shell or config.
    const lang = chunk.match(/```([a-z]*)\n/)[1];
    if (lang === 'ts' && spec !== null && !spec.includes(squash(code[1]))) {
      fail(lesson, `chunk ${n} code is not in test.spec.ts (screen and tested code have drifted)`);
    }
  });
}

console.log(problems ? `\n${problems} problem(s) in ${checked} lesson(s)` : `✓ ${checked} lesson(s) follow the format`);
process.exit(problems ? 1 : 0);
