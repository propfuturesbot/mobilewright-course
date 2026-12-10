# 30.4 notes for the recording lane

- Type: demo. Opener (4 scenes, about 2 min) + IDE segment `30-04-code`, file `targets.ts`, code from
  `testingbot.ts.txt`: the .env lines as comments + the `testingbot` case of src/config/targets.ts, re-wrapped.
- Driver: @testingbot/mobilewright-driver 0.8.0 (installed; peer `@mobilewright/protocol ^1.0.0`). Apps uploaded at
  allocation: apps/BrewStop.apk (android) and apps/BrewStop-sim.zip ('ios-simulator'). `build` = env.buildName
  ("local" on a laptop, `ci-<run id>` in GitHub Actions).
- The run (`smoke`) is MANUAL: needs a TestingBot account. Command `MW_TARGET=testingbot npm run test:smoke`
  (both projects, MW_WORKERS default 2). Stills: public/30-04/testingbot-dashboard.png,
  public/30-04/report-testingbot-link.png (labels TESTINGBOT and REPORT).
- Step `caution` is from the TestingBot README ("Current limitations" and Troubleshooting): an iOS project may never
  get a device in a mixed Android + iOS run unless workers exceed the number of projects.

## TODO(verify)

- Whole run: placeholder terminal (12 tests, 11 passed, 1 skipped, 3.4m) must be replaced by the real output.
  Which tests skip on TestingBot is unknown (nearest-store tokyo is fixme only for the local Android emulator issue;
  check `tests/stores/nearest-store.spec.ts` for how the fixme is scoped).
- Whether `npm run test:smoke` with 2 workers completes BOTH platforms on TestingBot, or the iOS half waits (README
  limitation). If it waits, record with MW_WORKERS=3 and keep the `caution` step; if it passes, soften `caution`.
- The iOS "Save Password?" sheet on a cloud simulator: AutoFill cannot be turned off there;
  `LoginScreen.dismissSavePasswordIfShown` should handle it (docs/VERIFIED.md). Confirm the iOS smoke tests pass.
- TestingBot trial terms (minutes, parallel sessions): not stated in narration; confirm a trial can run 2 sessions.
- The HTML report "TestingBot" annotation link (README): confirm it appears in our report.


## Recorded 2026-12-10

- Recorded on a TestingBot FREE plan (2 parallel sessions, ~29 min left after this): mixed run with 2 workers never got an iPhone (stopped after 20 min); 3 workers -> driver warns plan allows 2. So the lecture runs one project at a time: iOS 5/6 (tokyo setGeolocation not implemented), Android 1/6 (driver 0.8.0 openUrl bug: 'URI and package arguments are required'). Stills: dashboard of build brew-stop-ios (header with avatar cropped), report annotations with the TestingBot link. New step run_android; caution rewritten from the real experience.
