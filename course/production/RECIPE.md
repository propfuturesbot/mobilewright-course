# How every lecture is made

The owner's rules (2026-12-09), then the recipe that follows from them. Every lecture, on any machine,
follows this file. Lecture 1.1 is the reference: when in doubt, copy what it does.

## The owner's rules

1. **Coding is shown in the IDE**, clearly. No code is ever cropped. Important code is highlighted,
   and things animate while code is explained.
2. **The app is next to the IDE** while coding: both phones, stills between runs, real recordings during runs.
3. **Don't rush.** Typing is slow enough to follow; explanations get their own pause on the highlighted code.
4. **Say every transition.** "Now let's see this in code." "From this we learn that ..." Each new scene
   or section starts by connecting to what came before. Never read out a list of disconnected lines.
5. **Sound human, not robotic.** Spoken English: contractions, short sentences, "here's the thing",
   "notice what's missing", the occasional question. No "In this lecture we will". No textbook phrasing.
6. **Every lecture ends with** "Thanks for watching, and I'll see you in the next one." Only once. CourseSmith's
   closing card already says it ("And that's a wrap on this lecture. Thanks for watching..."): concept lectures keep
   that card and their script never says it; demo lectures cut that card and the IDE outro says it.
7. **Every lecture opens with a title preview** (CourseSmith's intro card counts; never two).
8. Voice: ElevenLabs **Tej_voice** everywhere (CourseSmith voice id `eleven-HRs5R8FwJBHvsw52nKMv`).
9. Background music under everything, quiet.

## Which recipe for which lecture

| Lecture type (COURSE.md) | Recipe |
| --- | --- |
| **demo** (189) | CourseSmith concept opener (hook, analogy, one diagram; 60-120 s) **+** IDE segment (code, runs on both phones, remember, outro) |
| **concept** (65) | CourseSmith only (whole lecture, 3-6 min), ending on the outro line |

Why: CourseSmith's whiteboard and diagram scenes are good at ideas; they are not a real editor and cannot
show the real app running. The IDE segment (`src/scenes/CodeWalk.tsx`) is the real code, the real
recordings and the real terminal output.

### CourseSmith opener / concept lecture

- `generate_lecture(lesson_id, "mixed-media-explainer", length="short" (opener) or "precise" (concept),
  voice_id=Tej_voice, export=False, options={mix_lanes: ["sketch","motioncraft"], sketch_style: "whiteboard",
  motioncraft_preset: <see below>, extended_brief: true, delivery: "human", tone: "conversational",
  research_enabled: false, background_music_enabled: true})`.
- The brief gives the narration **word for word**, one paragraph per scene, and what each scene shows.
- Then `get_script` and fix every scene whose narration drifted (`edit_scene`), delete any outro scene in an
  opener, check every label for wrong facts (it once wrote "Detox / Appium Architecture"), then export.
- MotionCraft preset per kind of scene: `swiss-poster` for flows and diagrams, `dashboard-loop` for
  CI / reports / numbers, `sticky-notes` for checklists and planning, `isometric-diorama` for
  architecture and layers, `highlighter` for reading docs or rules.

### IDE segment

- Script: `course/video/lectures/<id>-code/spec.json`. One step per beat: `type` (code types in),
  `explain` / `method` (highlight + marks + hover), `edit` (change code on purpose), `run`, `remember`, `outro`.
- Code in the lesson's `test.spec.ts`, lines **68 characters or fewer** (the build refuses a font under 22 px).
- Recordings: `lecture.py`'s `record_run` runs the spec on both phones and records both screens; trim each clip
  to app start -> result, hold the last frame.
- Build: `python3 course/video/tools/codewalk.py <id> --render`. Clips are cached by text, so a changed line
  is the only line re-voiced.
- Join: CourseSmith opener + IDE segment, loudness matched, into `course/video/out/<id>.mp4`.

## Checks before a lecture is "done"

- Stills at every step: nothing cropped, notes never cover code, phones visible.
- Narration matches the screen at each moment; every transition is spoken.
- One title card at the start, one "Thanks for watching" at the end.
- Facts: only Mobilewright 1.0.1 behaviour that has been run on a device in this repo.
