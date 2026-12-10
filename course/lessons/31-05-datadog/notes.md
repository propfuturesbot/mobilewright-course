# 31.5 notes for the recording lane

- Type: demo. Opener (~60 s) + IDE segment `31-05-code`, file `datadog.yml` shown as `pr.yml`: lines 81-98 of
  `.github/workflows/pr.yml` (the `datadog` job). The two upload commands are wrapped with `\` line continuations
  and the comment split in two; the shell commands are otherwise identical. The narration says they were wrapped.
- Runs: `junit` terminal only (01-01 on Android, then grep the `<testcase ...>` line). `datadog` MANUAL (BLOCKER).
- Facts: `needs`, `if: !cancelled()`, `DD_API_KEY` secret, per-step skip, `--service brew-stop-mobile-tests`,
  `--tags platform:android|ios`, `|| true` (pr.yml); "stores results, not screenshots" (docs/REPORTING.md).

## TODO(verify)

- BLOCKER: no Datadog account exists; Datadog has never been run from this repo (docs/VERIFIED.md). The `dd_tests` and
  `dd_flaky` narration ("an account I set up for this course", the service list, the flaky/slowest view) describes the
  intended stills. Check every sentence against the real screens; name the real view (e.g. "Flaky Tests") on screen.
- If no account is made, delete steps `dd_tests` and `dd_flaky` and the `datadog` recording, and say in `what_goes`
  that the upload has not been run from this repo.
- Real `<testcase ...>` attributes in `junit` (name, classname, time).


## Recorded 2026-12-10

- Datadog: real uploads from this Mac (datadog-ci 5.30.0, service brew-stop-mobile-tests, tags platform:android|ios, 31 test runs). Stills: CI/CD Optimization Explorer and Flaky Management ('No active flaky tests'); narration says it's day one. junit terminal shows the real <testcase> line.
