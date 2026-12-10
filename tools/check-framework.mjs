#!/usr/bin/env node
// The framework's rules, checked by a machine so people and AI agents cannot drift.
// Each rule has an id. docs/BEST-PRACTICES.md explains the reasons.
// Run: npm run lint:framework
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.ts') ? [path] : [];
  });

/** @type {{id:string, where:RegExp, bad:RegExp, except?:RegExp, message:string}[]} */
const lineRules = [
  { id: 'T1', where: /^tests\//, bad: /from ['"](?!(\.\.\/)+src\/fixtures['"])/, message: 'Tests import only from src/fixtures.' },
  { id: 'T2', where: /^tests\//, bad: /\b(screen|page)\.getBy(TestId|Text|Role|Label|Placeholder|Type)\(/, message: 'Tests do not locate elements. Add a locator to a screen object.' },
  { id: 'T3', where: /^(tests|src)\//, bad: /\b(sleep|waitForTimeout|setTimeout)\(/, message: 'No fixed waits. Use an assertion that waits, or expect.poll.' },
  { id: 'T4', where: /^(tests|src)\//, bad: /\bscreen\.(tap|doubleTap|longPress)\(\s*\d/, message: 'No coordinates. Locate the element.' },
  { id: 'T5', where: /^tests\//, bad: /\btest\.only\(|\bdescribe\.only\(/, message: 'Remove .only before committing.' },
  { id: 'T6', where: /^tests\//, bad: /['"`][\w.+-]+@[\w-]+\.[a-z]{2,}['"`]/, message: 'No account literals in tests. Use users.<role> from the fixtures.' },
  { id: 'T7', where: /^tests\//, bad: /\bnew [A-Z]\w*(Screen|Flow)\(/, message: 'Tests do not build screens or flows. Ask for the fixture.' },
  { id: 'S1', where: /^src\/screens\//, bad: /\bexpect\(/, except: /base\.screen\.ts$/, message: 'Screen objects do not assert. Return a locator and let the test assert.' },
  { id: 'S2', where: /^src\/screens\//, bad: /\.getByText\(/, message: 'Screens locate by test ID (this.id). Text changes with wording and language.' },
  { id: 'F1', where: /^src\/flows\//, bad: /\bexpect\(/, message: 'Flows do not assert. They get the app into a state; tests check it.' },
  { id: 'C1', where: /^(src|tests)\//, bad: /process\.env/, except: /^src\/config\//, message: 'Only src/config reads environment variables. Import `env`.' },
  { id: 'C3', where: /^(src|tests)\//, bad: /\.openUrl\(/, except: /^src\/utils\/navigator\.ts$/, message: 'Open deep links with navigator.open(...). It answers the iPhone\'s "Open in app?" prompt.' },
  { id: 'C2', where: /^(src|tests)\//, bad: /['"`]brewstop:\/\//, except: /^src\/utils\/deeplinks\.ts$/, message: 'Deep links live in src/utils/deeplinks.ts.' },
];

let problems = 0;
const report = (file, line, rule) => {
  problems++;
  console.log(`  ✗ ${file}:${line}  [${rule.id}] ${rule.message}`);
};

const files = [...walk(join(root, 'src')), ...walk(join(root, 'tests'))];
for (const path of files) {
  const file = relative(root, path);
  const text = readFileSync(path, 'utf8');
  const lines = text.split('\n');

  for (const rule of lineRules) {
    if (!rule.where.test(file) || rule.except?.test(file)) continue;
    lines.forEach((line, i) => {
      if (line.trim().startsWith('//') || line.trim().startsWith('*')) return;
      if (line.includes('framework-allow ' + rule.id)) return; // a reviewed, explained exception
      if (rule.bad.test(line)) report(file, i + 1, rule);
    });
  }

  // T8: every test carries @smoke or @regression, so CI knows when to run it.
  if (/^tests\//.test(file)) {
    lines.forEach((line, i) => {
      if (!/^\s*test\(/.test(line)) return;
      const head = lines.slice(i, i + 3).join(' ');
      if (!/@smoke|@regression/.test(head)) {
        report(file, i + 1, { id: 'T8', message: 'Every test needs a tag: @smoke or @regression.' });
      }
    });
  }
}

console.log(problems ? `\n${problems} rule violation(s) in ${files.length} files` : `✓ ${files.length} files follow the framework rules`);
process.exit(problems ? 1 : 0);
