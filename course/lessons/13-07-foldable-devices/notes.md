# 13.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~60 s) + IDE segment (`video/lectures/13-07-code/spec.json`).
- NEEDS A FOLDABLE ANDROID EMULATOR. The course machine has a Pixel 8 (API 36) and an iPhone 18 Pro; neither folds.
  Create and boot one whose AVD name contains "Fold" (e.g. a Pixel 9 Pro Fold / "7.6 Fold-in" system image), then:
  `FOLDABLE=1 npx mobilewright test course/lessons/13-07-foldable-devices --project=android`.
  Without `FOLDABLE` the test is skipped, so `npm run test:lessons` never waits for a missing phone.
- Stills: `13-07/ios-login.png`, `android-fold-open.png` (foldable, open, menu), `android-fold-folded.png` (folded,
  outer screen, menu). The iPhone panel is a still throughout.
- APIs from node_modules/@mobilewright/core/dist/device.d.ts: `setFoldState(state: FoldState)` ("Supported on foldable
  iOS simulators and Android emulators"), `screenSize(): { width, height, scale }`; `FoldState = 'folded' |
  'half-open' | 'open' | number` (protocol types.d.ts). `test.use({ deviceName })` is a Mobilewright fixture option
  (@mobilewright/test fixtures.d.ts).
- TODO(verify): everything in this lecture on a device. Specifically: `setFoldState` on a foldable Android
  emulator; whether `screenSize()` reports the outer (narrow) screen when folded (the width comparison depends on
  it; if it reports the same size, drop lines 21, 25 and 26 and the `l26_why` step, and check a visible element
  instead); whether the app relaunches or keeps state across the fold; whether the device name a regex sees is the
  AVD name.
- TODO(verify): the opener says the docs list foldable iOS simulators too (that is what device.d.ts says). Whether any
  foldable iOS simulator exists on this Mac's Xcode is unknown; the lecture does not show one.
- `device.openUrl` is called without the iPhone Open guard because the test only runs on the Android project.
- No deliberate failure in this lecture.
- TODO(verify): that the fold state persists into the next test when not reset (opener scene 2 and the afterEach
  comment say so).

## Verified 2026-12-09

- Foldable created with `avdmanager create avd -n Pixel_9_Pro_Fold_API_36 -k "system-images;android-36;google_apis;arm64-v8a"
  -d pixel_9_pro_fold` (no download: the image was installed). Recorded with the Pixel 8 shut down, so the lane's
  `adb` commands reach the foldable; afterwards the Pixel 8 was cold-booted again.
- The first lane run failed (only "Pixel 8 API 36" was online). On the foldable, the original code failed too: folding
  shows Android's lock screen ("Swipe up to continue") on the outer screen. Lines 21-25 now wait for that text, swipe
  up and wait for the menu title; the screen sizes are read after the screen has changed (an immediate read can be
  stale). Passed 3 of 3 by hand, then recorded (1 passed, 7.7 s). docs/VERIFIED.md issue 14.
- The fold state does persist: a run that failed while folded left the next run on a locked, folded phone.
- record.py's trim starts after the LAST dark frame, which for this lecture is the lock screen: `pass-android-t.mp4` was
  re-cut by hand from 4.9 s, and `android-fold-folded.png` (8.6 s) / `android-fold-open.png` (last frame) taken by hand.
  `ios-login.png` copied from 11-07 (same simulator, sign-in screen).

