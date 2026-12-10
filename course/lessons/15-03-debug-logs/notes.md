# 15.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment (`video/lectures/15-03-code/spec.json`), file `debug.sh`
  (`"language": "bash"`). The test it runs is `test.spec.ts` in this folder (the 15.2 greeting test, no `test.use`).
- Android only (`--project=android`), so the logs are readable. `phones` has one ANDROID still.
- Runs to record (from the repo root, one at a time):
  - `all`: `DEBUG='mw:*' npx mobilewright test course/lessons/15-03-debug-logs --project=android` (record the emulator
    screen: `15-03/all-android-t.mp4`).
  - `driver`: `DEBUG=mw:driver-mobilecli npx mobilewright test course/lessons/15-03-debug-logs --project=android`
    (terminal only; no video, the phone still stays).
  - Commands 3 and 4 are typed but not run on screen. If you run command 4, delete `debug.log` afterwards.
- Debug names, from `createDebug(...)` calls in node_modules (1.0.1): `mw:device`, `mw:web-locator`,
  `mw:test:fixtures`, `mw:driver-mobilecli`, `mw:device-pool`, `mw:reporter:upload`, `mw:driver-mobilenext`,
  `mw:driver-mobilenext:fleet-api`. The `debug` package writes to stderr and supports `,` lists and `-name` exclusions.
  docs/SETUP-MAC.md already recommends `DEBUG=mw:* npx mobilewright test <file>`.
- The quotes around `mw:*`: harmless in every shell; keeps a star from ever being read as a file pattern.

## TODO(verify)

- Both `terminal` blocks are invented placeholders: replace them with the real (trimmed) output. Then check the
  `run_all` and `run_driver` narration against what really prints (fixture connecting, app launch, deep link, repeated
  element dumps while the assertion waits). Reword any sentence that names a line that isn't there.
- That `mw:device-pool` actually prints something in a local run (if it's silent, pick a noisier part to exclude in
  command 3, from the real `all` output).
- That DEBUG output from Playwright worker processes reaches the terminal (it should: env is inherited, stderr is piped
  through by the runner).
