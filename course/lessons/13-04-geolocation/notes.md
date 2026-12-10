# 13.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~105 s) + IDE segment (`video/lectures/13-04-code/spec.json`).
  `script.md` is the older device-verified script (kept; its code blocks were updated to match the new file).
- Code changes from the device-verified version (passed on iOS 2026-12-09): lines re-wrapped to 68 characters;
  `device.openUrl` replaced by the 13.1 `openLink` helper (taps the iPhone "Open in 'Brew Stop'?" prompt;
  VERIFIED.md says a prompt left on screen breaks later runs); a `test.fixme` for Android with the reason.
  Same test title, same steps, same assertions.
- Android: `setGeolocation` does not reach the app on the local API 36 emulator (VERIFIED.md known issue 2); the
  Android half is `test.fixme` and shows as skipped. Record only the iPhone; the ANDROID panel is a still,
  `13-04/android-fixme.png`: the Android emulator on the sign-in screen (or a still of the terminal/report line
  showing the skipped test with its reason, if that reads better).
- Start: sign-in screen. On the iPhone, Brew Stop's location permission must be "not asked yet" so the prompt
  appears in the recording: run `xcrun simctl privacy <udid> reset location com.mwcourse.brewstop` first, or
  record after lesson 13.5's clean-up. If it was already granted, the run still passes; drop "the permission prompt
  flashes up" from `run_pass`.
- Stills: `13-04/ios-login.png`, `android-login.png`, `android-fixme.png`, `ios-permission.png` (the iOS location
  prompt, captured by hand), `ios-tokyo.png` (Shibuya card), `ios-london.png` (Covent Garden card).
- TODO(verify): which button `accept()` presses on the iOS location prompt (it has three: Allow Once, Allow While
  Using App, Don't Allow). The run passes, so it is one of the Allow buttons; the narration only says "the allow
  button".
- TODO(verify): whether the location must be set before the app launches (COURSE.md's open question). The verified
  run sets it after launch and before the Stores screen, which works on iOS.
- No deliberate failure in this lecture.
