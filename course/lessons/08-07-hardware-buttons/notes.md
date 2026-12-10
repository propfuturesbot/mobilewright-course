# 8.7 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/08-07-code/spec.json`). Two tests.
- Start: test 1 deep-links to `brewstop://login?as=demo`; test 2 to `brewstop://item/5` (Latte page).
- Stills: `08-07/ios-menu.png`/`android-menu.png`, `ios-home.png`/`android-home.png` (the phone's home screen),
  `ios-latte.png`/`android-latte.png` (Latte item page).
- No deliberate failure (pass run only).
- Watch for (VERIFIED.md): after HOME on iOS the app must come back to the foreground; a leftover "Open in 'Brew
  Stop'?" prompt blocks every later test ("launchApp: timed out ... foreground"). Restart the simulator if a take
  leaves the app in the background.
- The hover lists `'HOME' | 'BACK' | 'VOLUME_UP' | ...` from `HardwareButton` in
  `node_modules/@mobilewright/protocol/dist/types.d.ts`. The narration says "Home works on both" (lesson passed on
  both); it makes no claim about which other buttons exist on which phone.
- Dropped from the old script because not verified: "launchApp already waits for the app to come to the front".
- Code: re-wrapped to 68 chars only (two `expect.poll` chains on three lines each, headers on two lines). Same titles.
