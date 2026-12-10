# 31.2 notes for the recording lane

- Type: demo. Opener (~70 s) + IDE segment `31-02-code`, file `allure.sh` (bash).
- **Prerequisite (BLOCKER on 2026-12-09): this Mac has no Java runtime (`java -version`: "Unable to locate a Java
  Runtime") and no `allure` on PATH.** Install Java 17+ (e.g. Temurin 17, as `.github/actions/setup` uses) and the
  Allure 2 command line (`brew install allure`, or use `npx allure-commandline` as `cloud.yml` does) before recording.
- Runs:
  - `versions`: `java -version && allure --version`, terminal only.
  - `tests`: `rm -rf allure-results` first (hidden: the shown command is the ALLURE=1 run only, so old results never
    mix in), then `ALLURE=1 npx mobilewright test tests/menu --project=android`, Android recorded. Start: sign-in.
  - `results`, `generate`: terminal only. `generate` runs only `allure generate` because `npm run allure` ends in
    `allure open`, which serves forever and would hang the lane.
  - `report`: MANUAL, three stills (see spec).
- Facts: `ALLURE=1` -> `env.reporting.allure` (src/config/env.ts) -> `allure-playwright` pushed in the config;
  `npm run allure` = `allure generate allure-results --clean -o allure-report && allure open allure-report`
  (package.json); "needs Java" (docs/REPORTING.md, COURSE.md).

## TODO(verify)

- Allure has never been run from this repo (docs/VERIFIED.md). First real run: does `allure-playwright` 3.16.0 work
  with `@mobilewright/test` 1.0.1 at all? If not, stop: section 31.2-31.4 need rework.
- `tests/menu` test count (6 per VERIFIED.md) and the test names read out in `run_tests`.
- The Environment widget really shows `target` and `build` (`environmentInfo` in the config).
- `report_test`: that flow steps (`Start signed in (deep link)`) appear as Allure steps.
- Whether `allure-playwright` cleans `allure-results` itself at start (then the hidden `rm -rf` is harmless).
- Windows install path for Allure (scoop / npx) if the Windows students need a line; not narrated.

## Recorded 2026-12-10

- Installed `brew install allure` (2.46.2); Java = openjdk 17 from tools/env.sh. allure-playwright 3.16.0 works with
  @mobilewright/test 1.0.1. 6 menu tests passed; allure-results = 6 *-result.json + environment.properties (no
  attachments for passing tests). Overview: Suites groups by project ("android"); Environment shows target/build.
  Test page: hooks fold into "Before Hooks"; the narration no longer claims a deep-link step at top level.
- Path filter now `./tests/menu` (issue 13), in allure.sh too.
