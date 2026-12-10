# 30.9 notes for the recording lane

- Type: demo. Opener (3 scenes, about 1.5 min) + IDE segment `30-09-code`, file `targets.ts`, code from
  `cloud-settings.ts.txt`: the `cloud` object of src/config/targets.ts, the relevant lines of mobilewright.config.ts,
  and `users.standard` from src/config/env.ts.
- Run `parallel` is MANUAL (TestingBot account, plan with 3 parallel sessions).
- Step `both_platforms` refers to docs/VERIFIED.md issue 10 (local) and the TestingBot / Sauce README limitation.
- Brew Stop stores everything on the phone (no backend), so sharing the demo user across phones is safe here; the
  "one account per parallel test" rule is taught as advice for apps with a server. No per-worker account code exists
  in this repo; narration describes the idea only.

## TODO(verify)

- Placeholder terminal (31 tests, 3 workers, 25 passed, 6 skipped, 9.8m): replace with the real run.
- Step `plan_limit`: "extra workers wait in the provider's queue, using up your test timeout" comes from the
  TestingBot README troubleshooting row. Confirm on the real account, or soften.
- The opener's scene 1 error text ("Timed out 5000ms waiting for menu-title") is illustrative: check the CourseSmith
  label matches Mobilewright's real timeout message format.
