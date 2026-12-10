# 16.5 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, ~5 min). No IDE segment.
- `test.spec.ts` here is a real, runnable Screenplay version of the Section 16 test (same scenario and test name as
  16.2: sign in, add a Large Latte, check the cart). It type-checks (`npx tsc --noEmit -p .`). It uses only APIs
  from src/: `getByTestId`, `tap`, `fill(..., { mask })`, `waitFor({ state: 'visible' })`,
  `scrollIntoViewIfNeeded`, `screen.goBack()`, and data from `src/data`.
- Scenes 4 and 5 show code cards copied from this file: lines 90-100 (the test) and 51-60 (`SignIn`), 30-32 (`Tap`).
  Copy them exactly from the file; every line is <= 68 characters.
- "101 lines" (this file) vs "15 lines" (16.6's file) are the real line counts.
- The Screenplay here is the course's own small version (no library). The pattern names (actor, task, interaction,
  question, attemptsTo) are the standard Screenplay vocabulary. docs/ARCHITECTURE.md: "This framework does not
  use Screenplay."
- iPhone: this file has no Save Password guard; the simulator needs AutoFill off (`npm run setup:ios-simulator`).
- Ends on the next-lecture scene; no "Thanks for watching".

## TODO(verify)

- Scene 4 says the file is real and uses the same app; it has not been run on a device yet. Run
  `npx mobilewright test course/lessons/16-05-architecture-4-screenplay` once on both phones in the device lane
  (it is picked up by `npm run test:lessons` too). If it fails, fix the file, not the narration.
