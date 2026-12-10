# 12.8 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~65 s) + IDE segment (`video/lectures/12-08-code/spec.json`).
- Start: sign-in screen on both phones.
- Three runs, keys: `pass` (file as is: 3 passed, 3 skipped), `only` (broken copy with
  `test.only('shows the sign-in title'`: 2 tests run), `forbid` (same broken copy plus `--forbid-only`: refuses to
  run, exit 1; no phone recording, the stills stay up).
- Stills: `12-08/ios-login.png`, `android-login.png`, `android-item.png` (Latte page on Android).
- The forbid-only message is Playwright's text, found in node_modules/playwright/lib:
  `Error: item focused with '.only' is not allowed due to the '--forbid-only' CLI flag: "<title>"`. The exact title
  part may include the file path; replace the terminal with real output.
- Facts: `--forbid-only` flag (mobilewright cli.js); `forbidOnly: env.ci` in mobilewright.config.ts; `screen.goBack()` on
  Android and the "no Back on iPhone" difference are from lesson 8.7; `test.fixme` with a reason is used in
  tests/stores/nearest-store.spec.ts.
- The Back test calls `device.openUrl` without the iPhone "Open" guard on purpose: it is skipped on iOS before that
  line, and Android never shows the prompt. Do not reorder the `test.skip` line.
- TODO(verify): the list reporter's symbol for skipped/fixme tests ("-" is a guess).
