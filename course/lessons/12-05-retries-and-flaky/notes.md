# 12.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~85 s) + IDE segment (`video/lectures/12-05-code/spec.json`).
- Start: sign-in screen.
- The test is a deliberate fake: it fails on try 0 and passes on retry 1 (`testInfo.retry`). With
  `test.describe.configure({ retries: 1 })` it always ends "flaky" and the run exits 0, so it does not break
  `npm run test:lessons`.
- Two runs, two terminal/video keys: `pass` (plain run: 2 flaky, `echo $?` -> 0) and `strict` (same run with
  `--fail-on-flaky-tests`: 2 flaky, `echo $?` -> 1). codewalk.py accepts any key that is in both `terminal` and
  `videos`; record both as `12-05/<key>-<os>-t.mp4`. The two recordings look the same on the phones; only the
  terminal differs, so the `strict` clips may reuse the `pass` clips.
- Show `echo $?` after each run in the terminal (it is in the expected output).
- Facts: `--fail-on-flaky-tests`, `--retries`, `--repeat-each` are flags of `mobilewright test`
  (node_modules/mobilewright/dist/cli.js); `failOnFlakyTests` is a config option (config.d.ts); exit code is 0 when
  the run's status is "passed", 1 otherwise, 130 when interrupted (cli.js). This repo: `retries: env.ci ? 1 : 0`
  (mobilewright.config.ts), "repeat-each=20 --retries=0" recipe from docs/BEST-PRACTICES.md section 13.
- TODO(verify): `test.describe.configure({ retries })` and `testInfo.retry` are Playwright test-runner APIs (the
  types allow them; `@mobilewright/test`'s `test` is Playwright's TestType). Not yet run on a device in this repo.
- TODO(verify): that Playwright's status for a flaky run is "passed" (so exit 0 without the flag) and the exact list
  reporter lines (the terminal is a guess; replace with real output).
