# 14.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/14-02-code/spec.json`).
- Start: app on the sign-in screen. The test deep-links to `brewstop://help` (signs the demo user in, opens Settings > Help).
- Stills: `14-02/ios-login.png`, `android-login.png`, `ios-help.png`, `android-help.png` (Help screen, web page loaded).
- **Android WebView sessions (docs/VERIFIED.md known issue 9):** only the FIRST `getByWebView().page()` in a run works
  on the local Android emulator; a second one in the same run hangs for 60 s and can freeze the emulator. This file has
  one test, so record each run (pass, then the broken copy) as its own `mobilewright test` process. Cold-boot the
  emulator before recording if an earlier WebView run happened. Never run this file in the same process as other
  section 14 lessons.
- Deliberate failure: replace `const page = await screen.getByWebView().first().page();` with the three-line
  `getByWebView({ testId: 'help-webview' })` version (see the `break` step). Expected: Android fails (VERIFIED.md known
  issue 7). iOS result unknown.
- APIs: `getByWebView`, `.first()`, `.page()` (core `screen.d.ts`, `webview-locator.d.ts`); `webExpect` = `expect` from
  `@playwright/test`, as `src/fixtures/index.ts` exports it; verified by `tests/help/help-webview.spec.ts` on iOS (and
  on Android when run alone).

## TODO(verify)

- The `fail` run: what iOS does with `getByWebView({ testId: 'help-webview' })` (the narration "Whatever the iPhone
  does here" is true either way), how long Android takes to fail, and the real error text. The terminal `fail` lines
  are a guess; replace them with the real output. If Android fails only after a long hang, trim the clip.
- The `pass` timings are placeholders.
