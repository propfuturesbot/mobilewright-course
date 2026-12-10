# Reports and observability

| Report | Turn it on | Where it goes | Best for |
|---|---|---|---|
| List | always on | the terminal | watching a run |
| HTML | always on | `mobilewright-report/` → `npm run report` | one failed test: steps, screenshot, element tree |
| JUnit XML | always on | `test-results/junit.xml` | CI dashboards, Datadog, anything that reads test results |
| Allure | `ALLURE=1` | `allure-results/` → `npm run allure` | history and trends across runs; sharing with non-engineers |
| Blob | `MW_BLOB=1` | `blob-report/` | merging shards (CI only) |
| Datadog | `DD_API_KEY` secret | Datadog Test Optimization | flaky-test tracking and alerting over weeks |
| Provider dashboard | any cloud target | the provider's site | video and device logs of a cloud run |

The reporter list is built in `mobilewright.config.ts`. Note that `--reporter` on the
command line REPLACES this whole list, so prefer the environment variables above.

## What is saved when a test fails

- A screenshot (`use.screenshot: 'only-on-failure'`).
- The screen's element tree as JSON (`viewTree: 'on-failure'`). This is the most useful
  file for diagnosis: it shows whether the test ID the test wanted was on screen at all.
- Each `test.step` from the flows, so the report reads "Sign in as…", "Add Large Latte…".

## Allure

```bash
ALLURE=1 npm test
npm run allure        # needs Java on your PATH
```

`allure-playwright` works because Mobilewright runs on Playwright's test runner.
Not yet run against a phone from this repository.

## Datadog

Datadog reads the JUnit file. It stores results, durations and flakiness; it does not
store screenshots or element trees, which stay in the HTML report.

```bash
DD_API_KEY=... npx @datadog/datadog-ci junit upload \
  --service brew-stop-mobile-tests --tags platform:android test-results/junit.xml
```

`pr.yml` does this automatically when the `DD_API_KEY` secret exists.

## Checkly

Checkly offers a Playwright reporter (`@checkly/playwright-reporter`) that Mobilewright's
docs list as an integration. It is not wired into this repository. To add it, append
its reporter to the list in `mobilewright.config.ts` behind an environment variable,
the same way Allure is.

## Passwords in reports

`fill(value, { mask: true })` hides typed text in step titles. A screenshot or element
tree taken on failure can still show what a field displays, so use test accounts only.
