# 31.4 notes for the recording lane

- Type: demo. Opener (~65 s) + IDE segment `31-04-code`, file `allure-history.yml` (yaml, `phones: []`).
- The file is NOT in `.github/workflows` and must not be added there by the lane: it is the proposed addition, and
  the narration says so. Note: `nightly.yml`'s header comment mentions "one Allure report", but the nightly workflow
  builds only the HTML report; only `cloud.yml` builds Allure. Not narrated; worth fixing in the repo separately.
- Runs, terminal only, both run on Android (no recording needed): `run1` (clean, test 31.3's cart.spec.ts, generate),
  `run2` (test again, copy `allure-report/history` into `allure-results/history`, generate). Then `trend` MANUAL:
  `allure open allure-report`, still `31-04/allure-trend.png` with two runs in the Trend widget.
- Needs Java + Allure CLI (31.2 notes). Run 31.3 first is not required (run1 cleans).

## TODO(verify)

- The history mechanism (copy `allure-report/history` into `allure-results/history` before `generate`) is Allure 2
  behaviour; confirm the trend shows 2 runs with the installed CLI.
- The workflow steps (`actions/cache/restore@v4` / `save@v4` with `restore-keys`, `npx --yes allure-commandline`)
  have never run in GitHub Actions from this repo. The narration only claims the design; if it is ever added to
  `cloud.yml`, run it twice and check the trend.

## Recorded 2026-12-10

- run1 + run2 on Android, history copied by hand: history-trend.json has 2 entries and the Overview Trend widget
  shows a chart for 2 runs (an area, not bars; narration adjusted).
