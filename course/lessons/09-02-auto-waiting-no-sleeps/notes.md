# 9.2 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-02-code/spec.json`). Two tests.
- Start: the runner launches the app on the empty sign-in form (no deep links in section 9; tests sign in through
  the form). AutoFill Passwords must be off on the iOS simulator (`npm run setup:ios-simulator`).
- Note: `course/video/lectures/09-02/` holds the OLD-pipeline build of this lecture. The new kit is `09-02-code/`.
  Existing recordings in `public/09-02/` may be reusable if the file name on screen does not matter
  (this kit calls the file `waiting.spec.ts`).
- Stills: `09-02/ios-filled.png`/`android-filled.png`, `ios-spinner.png`/`android-spinner.png` (sign-in spinner
  showing), `ios-menu.png`/`android-menu.png` ("40 items").
- No deliberate failure (pass run only). The sleep is narrated (step `nosleep`), never typed: it is not in the file.
- The narration says "sign-in takes about a second on these phones" (from the old script's "about one second").
  TODO(verify): check against the recording; if it is clearly different, change that sentence.
- Dropped as unverified: "re-checks every tenth of a second", "toHaveText trims and collapses spaces".
- Code: re-wrapped to 68 chars only. Same titles.
