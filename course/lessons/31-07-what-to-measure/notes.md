# 31.7 notes

- Type: concept (CourseSmith only, `precise`). Ends section 31; last scene leads into section 32.
- Facts used: CI retries once (`retries: env.ci ? 1 : 0` in mobilewright.config.ts), so a fail-then-pass is reported
  as flaky; `fixme` tests exist in this repo (docs/VERIFIED.md), the example of a pass rate that rises without the
  app improving; the HTML report lists every test's duration; Datadog from 31.5.
- Nothing to verify: no device or product claims beyond the repo's own config.
