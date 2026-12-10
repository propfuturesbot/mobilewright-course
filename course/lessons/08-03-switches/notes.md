# 8.3 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/08-03-code/spec.json`). Two tests in one file.
- Start: test 1 deep-links to `brewstop://settings` (signs in demo, Settings tab); test 2 to `brewstop://login`.
- Data: Order updates must start ON and Marketing emails OFF (app defaults). Test 1 leaves Marketing on and Order
  updates off; confirm the app resets these on the next deep-link sign-in, or later tests (9.3, 9.9) that expect the
  defaults could see the changed state. They passed in the 2026-12-09 lesson run, so this is believed fine.
- Stills: `08-03/ios-settings.png`/`android-settings.png`, `ios-switched.png`/`android-switched.png` (Marketing on,
  Order updates off), `ios-login.png`/`android-login.png`, `ios-remember.png`/`android-remember.png` (Remember me on).
- No deliberate failure (pass run only).
- Dropped from the old script because not verified on device: "check fails right there if the app ignored the tap".
- Code: re-wrapped to 68 chars only (test headers on two lines). Same titles.
