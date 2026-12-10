# 30.6 notes for the recording lane

- Type: demo, watch only. Opener (3 scenes, about 1.5 min) + IDE segment `30-06-code`, file `targets.ts`, code from
  `saucelabs.ts.txt`: the `saucelabs` case of src/config/targets.ts, re-wrapped.
- Driver: @saucelabs/mobilewright-driver 0.1.1 (installed; peers mobilewright 1.0.1 exactly). README: Android 13+,
  avoid foldables, 30 s timeouts, set workers to the account's concurrency, run platforms in separate processes,
  HTML report links to the Sauce job.
- The run (`smoke`) is MANUAL and only possible with a Sauce Labs Enterprise account (COURSE.md / docs/CLOUD.md).
  Still public/30-06/sauce-results.png (label SAUCE LABS).

## TODO(verify)

- Plan requirement: COURSE.md says Enterprise; Sauce's README mentions a free tier with 1 concurrent device. Confirm
  before recording; if a free/trial account works, this lecture stops being watch-only (change title and narration).
- No Sauce account exists: placeholder terminal and still. If nobody can record it, replace `run_smoke` + `results`
  with a single explain step and a generic still.


## Recorded 2026-12-10

- Recorded with a non-Enterprise Sauce account: every test fails with 403 'RDC Access API is available to enterprise plans only'. run_smoke narrates the real error; `results` has no still (phones []), it describes what Sauce's driver docs promise.
