# 12.4 notes

- Type: concept. CourseSmith only (`concept.md`, 10 scenes, about 5 minutes). No code, no phones.
- Facts and where they come from:
  - Test timeout: `timeout` in mobilewright.config.ts (this repo: `60_000`), `--timeout` CLI flag
    (node_modules/mobilewright/dist/cli.js).
  - Action timeout: `use.actionTimeout`, "Default: 5000" (node_modules/mobilewright/dist/config.d.ts). This repo: 5 s local,
    30 s cloud (src/config/targets.ts).
  - Expect timeout: `expect.timeout`, "Default: 5000" (config.d.ts). Same 5 s / 30 s split in targets.ts.
  - Install: `use.installTimeout`, "Default: 60000" (config.d.ts, `DEFAULT_INSTALL_TIMEOUT`).
  - App launch: `use.appLaunchTimeout`, "Default: 20000" (config.d.ts).
  - Device allocation: `use.allocationTimeout`, default 900000 (15 min), "on its own clock, not the test timeout".
  - "Setup runs outside the test timeout": comment on the `device` fixture in
    node_modules/@mobilewright/test/dist/fixtures.js ("each stage carries its own bound").
  - The "launchApp: timed out waiting ... to be in foreground" story is VERIFIED.md's iPhone "Open in 'Brew Stop'?" issue.
- The script never states a default for the test timeout when the config does not set one.
  TODO(verify): Mobilewright's default test timeout when `timeout` is unset (Playwright's own default is 30 s; the
  Mobilewright README example sets `timeout: 30_000`). Add it to scene 3 only once confirmed.
- TODO(verify): whether `afterEach` counts against the test timeout in Playwright 1.65 (scene 3 deliberately only
  says the beforeEach hooks count).
- The concept card closes the lecture ("Thanks for watching..."): the script does not say it.
