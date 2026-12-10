# 18.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~85 s) + **two IDE segments** (one file each, like 05-06 / 05-06b):
  `course/video/lectures/18-06-code/spec.json` (`tests/settings/settings.spec.ts`, ends on a spoken bridge) and
  `course/video/lectures/18-06b-code/spec.json` (`tests/help/help-webview.spec.ts`, remember, outro).
  Join: opener -> 18-06 -> 18-06b.
- Code files: faithful copies of the real files wrapped to 68 characters, `.txt` (see 18-02 notes for why). In the help
  copy the fixme reason string is split with `+` (same string).
- Runs: `npx mobilewright test tests/settings --workers=2` (both phones; expected 10 passed) and
  `npx mobilewright test tests/help --workers=2` with `platforms: ["ios"]` (expected 2 passed, 2 skipped). Help is
  **fixme on Android** (VERIFIED known issue 9: a second web-view session in one run hangs mobilecli and can freeze the
  emulator). Record help in its own process, after the settings run, and cold-boot the emulator first if an earlier
  web-view run happened today.
- The rename test changes the display name to Asha; the next deep link to `brewstop://settings` signs in again as the
  demo user. Nothing to reset by hand.
- Stills: 18-06 from its pass run; 18-06b uses `18-06b/ios-login.png` and reuses `18-06/android-login.png`.

## TODO(verify)

- Trim terminals to 8 lines.
- `t2_why` says rename's Save also closes the keyboard so it can't cover the tab bar on Android: from
  `src/screens/settings.screen.ts` and VERIFIED known issue 6.
