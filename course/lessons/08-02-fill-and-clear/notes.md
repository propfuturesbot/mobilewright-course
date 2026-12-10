# 8.2 notes for the recording lane

- Type: demo. Opener (`opener.md`) + IDE segment (`video/lectures/08-02-code/spec.json`).
- Start: the test deep-links to `brewstop://login`, which signs out and shows the empty sign-in form.
- Stills: `08-02/ios-login.png`/`android-login.png`, `ios-email.png`/`android-email.png` (demo email filled),
  `ios-cleared.png`/`android-cleared.png` (email empty, Sign in greyed out).
- No deliberate failure in this lecture (pass run only).
- The run narration mentions the report's password step showing `***`. If possible, show the HTML report step
  after the run (an extra still `08-02/report-masked.png` would help), or trim that sentence.
- Code: re-wrapped to 68 chars only (header on two lines, final `expect` chain broken). Same test title.
- iOS: `npm run setup:ios-simulator` must have turned AutoFill Passwords off, or the "Save Password?" sheet appears
  after sign-in (VERIFIED.md).
