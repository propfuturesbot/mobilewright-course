# 13.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~60 s) + IDE segment (`video/lectures/13-06-code/spec.json`).
- Start: both phones in portrait, sign-in screen.
- Stills: `13-06/ios-login.png`, `android-login.png`, `ios-landscape.png`/`android-landscape.png` (menu in landscape).
- APIs: `device.setOrientation(o)`, `device.getOrientation()`, `Orientation = 'portrait' | 'landscape'`
  (node_modules/@mobilewright/core/dist/device.d.ts, @mobilewright/protocol types.d.ts). The README shows
  `device.setOrientation('landscape')` and says device capabilities "depend on the platform and driver".
  Brew Stop allows both orientations (`"orientation": "default"` in demo-app/app.json).
- TODO(verify): `setOrientation` and `getOrientation` on BOTH phones (COURSE.md lists this as unverified). Not run on a
  device in this repo yet. If either platform does not rotate, mark that half `test.fixme` with the reason (like 13.4)
  and say so honestly in `run_pass`.
- TODO(verify): in landscape the keyboard may cover most of the screen after `fill`; the test only reads
  `menu-count`, which sits above the list. If it is covered on Android, hide the keyboard first
  (`screen.keyboard.hide()`, lesson 8.6).
- No deliberate failure in this lecture.
- TODO(verify): that the orientation persists into the next test when not reset (the opener and the afterEach
  comment say so; the device fixture relaunches the app but does not reset orientation in its code).
