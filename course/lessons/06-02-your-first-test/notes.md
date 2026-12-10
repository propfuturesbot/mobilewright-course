# 6.2 notes

- Recipe: opener (CourseSmith, `length="short"`) + IDE segment `course/video/lectures/06-02-code/spec.json`.
- The old pipeline files in `course/video/lectures/06-02-code/` (narration.json, segments.json, take.json,
  take_job.txt, walk.json) were left alone. `codewalk.py 06-02` will overwrite walk.json when it builds.
- test.spec.ts was re-wrapped to 68 characters (same tokens as before; now identical to 1.1's file).
  The checker `npm run lint:lessons` compares script.md chunks to test.spec.ts and will now report the
  wrapped lines (script.md was not changed).
- App must start on the sign-in screen, fields empty. Demo account `demo@brewstop.app` / `coffee123`.
- Stills: `06-02/ios-login.png`, `android-login.png` (sign-in), `ios-filled.png`, `android-filled.png`
  (both fields filled), `ios-menu.png`, `android-menu.png` (menu with "Hi Demo, what would you like?").
- Run command recorded: `npx mobilewright test course/lessons/06-02-your-first-test` (iOS + Android).
- Deliberate failure: edit `Hi Demo` -> `Hi Tejasvi` (line 9). The terminal lines are placeholders; replace
  with the real output after recording.
- "Up to five seconds": true for the local target (`src/config/targets.ts`, expectTimeout 5_000);
  cloud targets use 30 s. The narration says "in this project".
- iPhone: run `npm run setup:ios-simulator` first, or the "Save Password?" sheet breaks the run (VERIFIED.md).
- TODO(verify): the exact terminal line format for a lesson path (`test.spec.ts` vs the full
  `course/lessons/...` path) and the Expected/Received wording; replaced by real output anyway.
