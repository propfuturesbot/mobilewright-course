# 29.4 notes for the recording lane

- Type: demo. Opener (4 scenes, about 95 s) + IDE segment `29-04-code`, file `android-smoke.yml` shown as pr.yml:
  the `android-smoke` job of .github/workflows/pr.yml without its last (upload) step, which is 29.6.
- Re-wraps (checked): the KVM `echo` line is split with shell `\` continuations into two quoted words; `echo` joins
  them with one space, so the output is byte-for-byte the same (checked in bash). `script:` uses `>-`, which YAML
  folds back into the one-line command (checked with Ruby: identical string). Everything else loads to the same data.
- No phones in the editor (the phone is on a GitHub runner). One MANUAL capture (`gh_android`).
- 28.3 skipped this job's KVM step and promised it here; the opener says so.

## TODO(verify)

- BLOCKER: pr.yml has never run on GitHub (docs/CI.md and COURSE.md section 29 "Verify on device": emulator start
  and KVM acceleration on ubuntu-latest must be proven in a real run before recording).
- `gh_android` terminal is a placeholder (count, "2 workers", the skipped tokyo test). Replace with the real log.
- With the local target, `workers` defaults to 2 (targets.ts) but the runner has one emulator. Expected: the second
  worker waits for the emulator between tests (the device pool hands it over), so the run is correct but not faster.
  Confirm the job does not hit `device allocation timed out`. If it does, pr.yml needs `MW_WORKERS: '1'` for the
  single-phone jobs (tell the owner; the writer did not change .github/).
- CI uses API 35 (Android 15); everything verified locally is API 36. Geolocation tests are fixme on Android anyway.
