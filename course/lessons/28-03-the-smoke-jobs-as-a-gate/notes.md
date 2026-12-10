# 28.3 notes for the recording lane

- Type: demo. Opener (about 80 s) + TWO IDE parts: `28-03-code` (file `pr-smoke.yml`, shown as pr.yml: the
  android-smoke and ios-smoke jobs, with the KVM step and the simulator-boot step replaced by one comment each, and
  `script:` wrapped with `>-`, which YAML joins back into the same one-line command) and `28-03b-code` (file
  `config-ci.ts.txt`, an excerpt of src/config/env.ts and mobilewright.config.ts with the comment wrapped). Join them
  in that order; only 28-03b has the outro.
- Runs:
  - `smoke_android` (28-03): `CI=1 npx mobilewright test tests --project=android --grep @smoke`, Android only.
    Expect 5 passed, 1 skipped (tokyo, test.fixme on Android). CI=1 turns on retries=1 and forbidOnly, nothing else
    (src/config/env.ts `ci`).
  - `sneaky_rules` (28-03b): sandbox + `sneaky.spec.ts.txt` as tests/cart/sneaky.spec.ts, `npm run lint:framework
    --silent`. REAL output 2026-12-09: "✓ 30 files follow the framework rules" (exit 0). The file is `test` and
    `.only(` on separate lines; it type-checks (tsc exit 0 in the sandbox).
  - `sneaky_ci` (28-03b): same sandbox, `env CI=1 npx mobilewright test tests --list`. Expect fail before any device
    is used.

## TODO(verify)

- `sneaky_ci`: the error text in the spec is the Playwright runner's forbid-only message from memory. Replace it with
  the real output. If `--list` does NOT fail with forbidOnly, drop `--list` (the sandbox has no apps/ folder, so do it
  only if the error comes before app install), or tell the writer to change `run_sneaky_ci`.
- `why_retries` says a flaky test does not turn the job red (Playwright default). Confirm once: a test that fails then
  passes on the retry ends the run with exit 0.
- Smoke terminal test names are placeholders.
