# 8.6 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/08-06-code/spec.json`). Two tests.
- Start: test 1 deep-links to `brewstop://login?as=demo` (menu); test 2 to `brewstop://settings`.
- Data: test 2 renames the display name to "Asha" and does not put it back. 8.8 and 9.x tests that read the name or
  greeting ("Hi Demo") passed after this in the 2026-12-09 run, so the deep-link sign-in presumably resets it.
  TODO(verify) if a later take sees "Hi Asha".
- Stills: `08-06/ios-menu.png`/`android-menu.png`, `ios-search.png`/`android-search.png` (latte typed, keyboard up on
  Android), `ios-settings.png`/`android-settings.png`, `ios-saved.png`/`android-saved.png` ("Name saved").
- Deliberate failure (multi-line; the old Break regex cannot express it): in a broken copy, delete lines 13-15
  (`keyboard.hide()`, the `expect.poll` line after it, and the blank line). Exact edit is in spec.json step `break`.
- TODO(verify): the fail run. VERIFIED.md known issue 6 is the basis (the Android keyboard covered the tab bar and the
  next tab tap was lost). Confirm the broken copy fails on Android, and record what iOS does (with the simulator's
  hardware keyboard connected there may be no on-screen keyboard, so iOS probably passes). The fail run is recorded on
  Android only (`recordings.fail`: `--project=android`, `platforms: ["android"]`), and the narration now SAYS the
  iPhone simulator passes because no on-screen keyboard comes up. TODO(verify) that claim: run the broken copy once on
  iOS (no recording needed); if iOS also fails, change the `break` step's last sentence. If Android does not fail,
  drop `break` + `run_fail`.
- Replace both terminals with the real output.
- Code: re-wrapped to 68 chars only. Same titles.
