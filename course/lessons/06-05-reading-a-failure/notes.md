# 6.5 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/06-05-code/spec.json`.
- test.spec.ts (10 lines) fits the IDE with the terminal.
- App starts on the sign-in screen, fields empty.
- Runs to record, in order:
  1. `pass`: the file as it is (both phones).
  2. `fail`: break `toHaveText('Wrong email or password')` -> `toHaveText('Wrong password')` (line 9).
  3. `missing`: original text restored, then `'login-error'` -> `'login-eror'` (line 8). NEW compared to the
     old script, which only showed this failure as text on screen; it is now a real recorded failure.
- Stills: `06-05/ios-login.png`, `android-login.png`; and the real failure screenshots from run 2's
  `test-results/` folder saved as `06-05/ios-failure-shot.png` and `06-05/android-failure-shot.png`.
- The terminal blocks are placeholders; replace with real output.
- TODO(verify): the exact failure wording for both runs. The narration relies on two phrases: the first
  failure shows the received text, the second says "no matching element was found". If 1.0.1 words these
  differently, re-voice `read_values` and `run_missing` with the real wording.
- TODO(verify): which line the code frame arrow points at now that the assertion is wrapped
  (`expect(...)` on line 8, `.toHaveText(...)` on line 9). The narration avoids a number ("an arrow at our
  to have text line"); the placeholder terminal guesses 9.
- TODO(verify): the failure takes "a few seconds" (5 s expect timeout locally, `src/config/targets.ts`).
- Screenshot only on failure and the element tree: from `mobilewright.config.ts`
  (`screenshot: 'only-on-failure'`, `viewTree: 'on-failure'`).
