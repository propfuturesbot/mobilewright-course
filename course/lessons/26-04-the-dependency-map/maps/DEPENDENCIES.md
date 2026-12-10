# Dependency map

What this framework needs from outside the repository.
Every line names the file it came from.

## Packages (package.json, exact versions)

| Package | Version | Used for |
|---|---|---|
| mobilewright | 1.0.1 | the runner and CLI |
| @mobilewright/test | 1.0.1 | `test`, `expect` |
| @playwright/test | 1.65.2 | `webExpect`, help page |
| @testingbot/mobilewright-driver | 0.8.0 | MW_TARGET=testingbot |
| @saucelabs/mobilewright-driver | 0.1.1 | MW_TARGET=saucelabs |
| allure-playwright | 3.16.0 | reporter when ALLURE=1 |
| allure-js-commons | 3.16.0 | Allure API |
| typescript | 7.0.2 | `npm run typecheck` |
| @types/node | 26.6.11 | Node types |

- Node 22.12 or newer (package.json, "engines").
- Cloud drivers load only for their MW_TARGET, through
  `load()` (src/config/targets.ts).
- @mobilewright/driver-mobilenext is not in package.json.
  It arrives with mobilewright (package-lock.json).
- @browserstack/mobilewright and @testmuai/mobilewright are
  not installed. targets.ts asks for them by name.
- CI also needs Java 17 (.github/actions/setup/action.yml).

## Phones and app files

Local (src/config/targets.ts, MW_TARGET=local):

- ios: an iPhone simulator (`deviceName: /iPhone/`).
- android: an Android emulator.
- Both must already run. Mobilewright starts neither.
- 2 workers, 5 s action and expect timeouts.

Cloud (same file): 2 workers, 30 s timeouts.

- testingbot: Android emulator, iPhone simulator.
- saucelabs: Pixel (not Fold), Android 13+;
  iPhone, iOS 17+.
- mobilenext: real Android; real iPhone, iOS 17+.
- browserstack: Pixel 8 or iPhone iOS 17+, one per run.
- testmu: real Android; real iPhone if an iOS app is set.
- A real iPhone runs only when a signed .ipa is set.

App files (src/config/env.ts):

- apps/BrewStop.apk (Android).
- apps/BrewStop-sim.zip (iPhone simulator).
- Bundle ID com.mwcourse.brewstop (mobilewright.config.ts).
- Both built by `npm run build:apps` (package.json).

## Environment variables the code reads

src/config/env.ts:

| Variable | Default | Does |
|---|---|---|
| MW_TARGET | local | where the phones are |
| CI | unset | 1 retry, forbidOnly |
| MW_BUILD | ci-<run id> or local | run name |
| GITHUB_RUN_ID | set by Actions | MW_BUILD default |
| APP_BUNDLE_ID | com.mwcourse.brewstop | app ID |
| ANDROID_APP | apps/BrewStop.apk | Android app |
| IOS_SIM_APP | apps/BrewStop-sim.zip | sim app |
| IOS_IPA | unset | real iPhone app |
| TEST_USER_EMAIL | demo@brewstop.app | standard |
| TEST_USER_PASSWORD | built-in demo value | standard |
| LOCKED_USER_EMAIL | locked@brewstop.app | locked |
| LOCKED_USER_PASSWORD | built-in demo value | locked |
| ALLURE | unset | 1 adds Allure |
| MW_BLOB | unset | 1 writes blob reports |

src/config/targets.ts:

| Variable | Needed when |
|---|---|
| MW_WORKERS | optional, default 2 |
| TESTINGBOT_KEY, TESTINGBOT_SECRET | testingbot |
| SAUCE_USERNAME, SAUCE_ACCESS_KEY | saucelabs |
| MOBILENEXT_API_KEY | mobilenext |
| BROWSERSTACK_USERNAME | browserstack |
| BROWSERSTACK_ACCESS_KEY | browserstack |
| BROWSERSTACK_PLATFORM | browserstack, ios or not |
| IOS_IPA | browserstack on ios |
| TESTMU_USERNAME, TESTMU_ACCESS_KEY | testmu |
| TESTMU_ANDROID_APP | testmu |
| TESTMU_IOS_APP | testmu, optional |

Outside src/config:

- MW_AUTOFILL (tools/simulator-setup/autofill-off.setup.ts).
- PLAYWRIGHT_HTML_OUTPUT_DIR, set in nightly.yml and read
  by the runner, not by this repo's code.

## CI workflows (.github/workflows)

| Workflow | Trigger | Secrets |
|---|---|---|
| pr.yml | pull request; push to main | DD_API_KEY (opt.) |
| nightly.yml | 02:00 UTC daily; by hand | none |
| cloud.yml | Mon 04:00 UTC; by hand | provider keys |
| ai-triage.yml | pr.yml fails on a PR | ANTHROPIC_API_KEY |
| course-canary.yml | 05:00 UTC daily; by hand | none |

- cloud.yml secrets: TESTINGBOT_KEY, TESTINGBOT_SECRET,
  MOBILENEXT_API_KEY, SAUCE_USERNAME, SAUCE_ACCESS_KEY.
- ai-triage.yml also uses GITHUB_TOKEN, which GitHub
  provides. Nobody sets it.
- Every job: Node 22, Java 17, `npm ci`
  (.github/actions/setup/action.yml).

## Where code and docs do not match

1. .env.example leaves out MW_BUILD, LOCKED_USER_EMAIL,
   LOCKED_USER_PASSWORD and MW_BLOB. env.ts reads all four.
2. docs/ARCHITECTURE.md, docs/BEST-PRACTICES.md and
   CONTRIBUTING.md say only env.ts reads process.env.
   targets.ts reads it too (MW_WORKERS, provider keys).
   CLAUDE.md says "src/config", which is true.
3. tools/simulator-setup/autofill-off.setup.ts reads
   MW_AUTOFILL, outside src/config.
4. targets.ts supports browserstack and testmu. cloud.yml
   runs neither, and docs/CI.md lists none of their secrets.
5. cloud.yml skips a provider by checking one key only
   (e.g. SAUCE_ACCESS_KEY). With half a pair set, the job
   runs and need() throws. docs/CI.md says it skips.
6. nightly.yml's header says "@regression" and "one Allure
   report". It runs every test with no --grep, and never
   sets ALLURE=1, so no Allure report is made.
7. docs/CI.md gives course-canary.yml no "by hand"; the
   file has workflow_dispatch. It gives cloud.yml no time;
   the file says 04:00 UTC.
8. `npm run allure` calls `allure`, and cloud.yml runs
   allure-commandline and pr.yml @datadog/datadog-ci with
   npx --yes. None of the three is in package.json.
9. docs/CI.md: no workflow has run on GitHub yet.
