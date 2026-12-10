# 18.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + **two IDE segments**, because CodeWalk shows one file per walk
  (same pattern as 05-06 / 05-06b):
  - `course/video/lectures/18-02-code/spec.json`: `tests/auth/login.spec.ts`, one run, ends on the spoken bridge to
    the second file (no remember, no outro);
  - `course/video/lectures/18-02b-code/spec.json`: `tests/auth/first-launch.spec.ts`, one run, remember, outro.
  - Join order: CourseSmith opener -> 18-02 -> 18-02b. Build with `codewalk.py 18-02 --render` and `... 18-02b --render`.
- Code files: `login.spec.ts.txt` and `first-launch.spec.ts.txt` are faithful copies of the real files, only wrapped
  Prettier-style to 68 characters. They end in `.txt` on purpose: the import path `../../src/fixtures` is correct for
  `tests/auth/`, not for this folder, so as `.ts` they would break `npm run typecheck` (tsconfig includes
  `course/lessons`), and as `.spec.ts` the runner would pick them up (`testMatch` includes `course/lessons`).
- Runs (real files, nothing edited): `npx mobilewright test tests/auth/login.spec.ts --workers=2` and
  `npx mobilewright test tests/auth/first-launch.spec.ts --workers=2`. `--workers=2` is now the local default (`MW_WORKERS ?? 2`,
  `src/config/targets.ts`); with one worker the second platform is never allocated a device and hangs until
  `allocationTimeout` (docs/VERIFIED.md known issue 10).
- Start: app on the sign-in screen (both phones). first-launch wipes the app's data on purpose; after it the app is
  signed out, which is fine.
- No deliberate failure in this lecture.
- Stills: `18-02/ios-login.png`, `18-02/android-login.png`, `18-02b/ios-login.png`, `18-02b/android-login.png`
  (first frames of each pass run). `18-05` and `18-06b` reuse the Android stills from here / 18-06 (their runs record
  only the iPhone).

## TODO(verify)

- Terminal output after recording: the real list will be longer than the 8-line terminal panel. Keep the command,
  two or three result lines, `...`, and the totals (as the placeholder does). Expected totals: 8 passed; 2 passed.
- The run narration names the order the tests appear on screen; adjust if the recording shows them differently.
