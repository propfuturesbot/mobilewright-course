# 12.1 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~95 s) + IDE segment (`video/lectures/12-01-code/spec.json`).
- Start: app on the sign-in screen, NOT remembered (no saved user). If a previous run leaked a remembered user,
  sign out once by hand first.
- iPhone: AutoFill must be off (`npm run setup:ios-simulator`), or the "Save Password?" sheet hides the app after
  sign-in (VERIFIED.md known issue).
- Stills: `12-01/ios-login.png`, `android-login.png`, `ios-settings.png`, `android-settings.png` (Settings with Sign
  out visible), `ios-menu.png`, `android-menu.png`.
- Deliberate failure: `Hi Demo` -> `Hi Tejasvi` (line 34, only occurrence). Expected result: test 1 fails on both,
  afterEach still signs out, test 2 passes on both. That second pass IS the point of the lecture: record it.
- New lesson code, not yet run on a device. APIs all verified elsewhere in this repo: `login-remember` + `check()`
  (switches, 8.3), `terminateApp`/`launchApp` (tests/auth/first-launch), `waitForEvent('dialog')` + `accept()` on the
  Sign out alert (tests/settings), `scrollIntoViewIfNeeded` (src/screens/settings.screen.ts).
- TODO(verify): that "Remember me" really reopens on the menu after `terminateApp` + `launchApp` on both phones
  (App.tsx reads `brewstop.user` from AsyncStorage at launch, so it should).
- Replace the terminal output with the real one (the order of lines and timings will differ).
