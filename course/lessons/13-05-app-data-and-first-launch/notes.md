# 13.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~90 s) + IDE segment (`video/lectures/13-05-code/spec.json`).
- Start: sign-in screen with the welcome banner already dismissed on both phones (the `open` narration says "no
  welcome banner on either"). Run tests/auth/first-launch once beforehand if the banner is showing.
- Stills: `13-05/ios-login.png`, `android-login.png` (no banner), `ios-welcome.png`/`android-welcome.png` (banner
  visible after clearData), `ios-permission.png`/`android-permission.png` (the location permission prompt, captured
  by hand).
- The afterEach clears data again (permission back to "not asked") and dismisses the banner, so later tests (13.4,
  tests/stores) are not left with a denied location permission.
- Facts: `app.clearData()` behaviour (stops the app; resets permissions on Android and iOS simulators; throws on
  real iOS) is from node_modules/@mobilewright/core/dist/app.d.ts and device.d.ts. Test 1 mirrors the device-verified
  tests/auth/first-launch.spec.ts (passes on both phones). "Location permission denied" text and the denied path
  (no location needed) are from demo-app/src/screens/StoresScreen.tsx.
- TODO(verify): test 2 on both phones: that `waitForEvent('dialog')` reports the location prompt with
  `type() === 'permission'`, and that `dismiss()` presses "Don't Allow" on the iPhone's three-button prompt and
  "Don't allow" on Android.
- TODO(verify): the welcome banner's "Got it" button (`welcome-dismiss`) is tappable right after `launchApp` in the
  afterEach (same as test 1, which is verified).
- No deliberate failure in this lecture.
