# 12.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~85 s) + IDE segment (`video/lectures/12-02-code/spec.json`).
- Start: sign-in screen, no remembered user. Record with `--workers=2` so each phone has its own worker.
- Stills: `12-02/ios-login.png`, `android-login.png`, `ios-saved.png`/`android-saved.png` (Settings, "Name saved"),
  `ios-menu.png`/`android-menu.png` (menu greeting "Hi Asha N").
- Deliberate failure (an `edit` that splits the test in two, then a second `edit` that puts it back). For the fail
  recording, run a broken copy where the line `  await screen.getByTestId('tab-menu').tap();` is preceded by
  `});\n\ntest('then the menu greets them', async ({ screen }) => {`. Expected: test 1 passes, test 2 fails on both
  phones at the `tab-menu` tap (fresh app, sign-in screen, no tab bar). No new recording is needed after the fix edit.
- TODO(verify): the worker numbers shown on the phones. Playwright gives every worker process its own
  `workerIndex`; with two projects you should see two different numbers (e.g. "Asha 0" and "Asha 1") whatever
  `--workers` is. The narration only claims "a different number" on each phone.
- TODO(verify): exact failure text for the `tab-menu` tap (the terminal line is a guess); replace with real output.
- Fact used: the `device` fixture is test-scoped and the app is terminated and relaunched before every test
  (`node_modules/@mobilewright/test/dist/fixtures.js`, `autoAppLaunch` default true), so app memory never carries
  over between tests. The narration deliberately does not claim what happens if `beforeAll` asks for `device`.
