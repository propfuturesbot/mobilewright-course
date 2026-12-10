# Dependency map

What this framework needs from outside the repository.

## Packages (package.json, exact versions)

- mobilewright and @mobilewright/test 1.0.1: everything.
- @playwright/test 1.65.2: webExpect, for the help page.
- typescript 7.0.2: npm run typecheck.
- @testingbot/mobilewright-driver 0.8.0 and
  @saucelabs/mobilewright-driver 0.1.1: cloud drivers,
  loaded only for that MW_TARGET. (src/config/targets.ts)
- allure-playwright 3.16.0: only when ALLURE=1.
- Node 22.12 or newer. (package.json, "engines")

## Phones and apps

- Local: an iPhone simulator and an Android emulator,
  already running. Mobilewright does not start them.
  (CLAUDE.md, src/config/targets.ts)
- The apps: apps/BrewStop.apk and apps/BrewStop-sim.zip,
  built by tools/build-apps.sh. (src/config/env.ts)

## Environment variables (src/config/env.ts, targets.ts)

- MW_TARGET: local, or a cloud provider. Default: local.
- MW_WORKERS: phones at once. MW_BUILD: the run's name.
- APP_BUNDLE_ID, ANDROID_APP, IOS_SIM_APP, IOS_IPA: apps.
- TEST_USER_*, LOCKED_USER_*: accounts. Defaults built in.
- ALLURE, MW_BLOB: reports. CI: retries and forbidOnly.
- Cloud keys, one set per provider, read with need().

## CI (.github/workflows)

- pr.yml: every pull request and push to main. No secrets.
- nightly.yml: 02:00 UTC. Every test, Android in 3 shards.
- cloud.yml: Mondays. The provider's keys, as secrets.
- ai-triage.yml: after pr.yml fails. ANTHROPIC_API_KEY.
- course-canary.yml: 05:00 UTC, for the course authors.
- pr.yml's Datadog upload is optional: DD_API_KEY.

## Surprises

- LOCKED_USER_EMAIL, LOCKED_USER_PASSWORD and MW_BUILD are
  read in env.ts, but missing from .env.example.
- docs/CI.md: none of the workflows has run on GitHub yet.
