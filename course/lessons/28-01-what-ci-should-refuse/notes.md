# 28.1 notes

- Type: concept. CourseSmith only (9 scenes, about 4.5 min). No recording.
- Facts: rules job (`npm run check`) in `.github/workflows/pr.yml`; T5 in `tools/check-framework.mjs`; `forbidOnly:
  env.ci` and `retries: env.ci ? 1 : 0` in `mobilewright.config.ts`; `android-smoke` and `ios-smoke` both `needs: rules`.
  No job runs new tests with `--repeat-each` (COURSE.md: "not in pr.yml yet"). The 3-runs rule: CLAUDE.md, CONTRIBUTING.md,
  `.github/pull_request_template.md`.
- Scene 2 is a repo WITHOUT guardrails (here, forbidOnly would fail a CI run with test.only).
- TODO(verify): "a flaky test doesn't block the merge" relies on the Playwright runner's default (a test that passes on
  retry is "flaky" and the run exits 0). Confirm with Mobilewright 1.0.1 when 28.3 is recorded.
