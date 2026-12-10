# 12.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~90 s) + IDE segment (`video/lectures/12-03-code/spec.json`).
- Start: sign-in screen, no remembered user (test 3 expects the sign-in form).
- Stills: `12-03/ios-login.png`, `android-login.png`, `ios-menu.png`/`android-menu.png`,
  `ios-search.png`/`android-search.png` (menu filtered to "latte", "6 items").
- No deliberate failure in this lecture (no `fail` run, no `fail` videos).
- Facts: '6 items' for "latte" and '12 items' for the Tea filter come from tests/menu/menu.spec.ts and
  src/data/menu.ts (`counts.tea`). The fixture mirrors what the framework does in src/fixtures/index.ts
  (`navigator`) + src/utils/navigator.ts + AuthFlow.startSignedIn; Part 4 builds on it.
- The fixture uses `isVisible({ timeout })` for the iPhone "Open" prompt, the same guard as lessons 8.x.
  src/utils/navigator.ts does the same with `waitFor(...).catch(...)`.
- "Fixtures are lazy" is Playwright test-runner behaviour (a fixture is only set up for tests that use it).
  TODO(verify) on device: test 3 starts on the sign-in screen (it should; nothing signs it in).
