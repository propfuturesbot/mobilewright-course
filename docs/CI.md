# CI with GitHub Actions

Five workflows live in `.github/workflows/`. None of them has run on GitHub yet from
this repository: push it to GitHub and run each once before relying on it.

| Workflow | Runs when | What it does | Needs |
|---|---|---|---|
| `pr.yml` | every pull request, and pushes to `main` | rules check, then `@smoke` on an Android emulator and an iPhone simulator | nothing |
| `nightly.yml` | 02:00 UTC, or by hand | all tests; Android split over 3 emulators; one merged report | nothing |
| `cloud.yml` | Mondays, or by hand | the same tests on cloud devices | a provider's secrets |
| `ai-triage.yml` | after `pr.yml` fails on a pull request | an AI agent comments a diagnosis | `ANTHROPIC_API_KEY` |
| `course-canary.yml` | 05:00 UTC | course authors only: newest Mobilewright against every lesson | nothing |

## The order of the pull-request jobs

```
rules  ──►  android-smoke  ──►  datadog (optional)
       └─►  ios-smoke      ──┘
```

`rules` runs `npm run check` first because it needs no phone and fails in about a
minute. There is no point booting two phones for code that breaks a framework rule.

## Why each platform runs where it does

| Platform | Runner | Reason |
|---|---|---|
| Android emulator | `ubuntu-latest` | Linux runners are the cheapest, and the emulator runs there with hardware acceleration (the KVM step) |
| iPhone simulator | `macos-latest` | Simulators exist only on macOS. macOS minutes cost about ten times Linux minutes, so only `@smoke` runs on every pull request |
| Cloud devices | `ubuntu-latest` | The phones are in the provider's data centre; the runner only sends commands |

## Sharding (nightly)

One emulator runs tests one after another. `--shard=1/3`, `2/3`, `3/3` splits the list
across three machines. Each writes a "blob" report (`MW_BLOB=1`), and the last job
merges them with `npx mobilewright merge-reports`. Cloud runs do not need shards:
raise `MW_WORKERS` instead.

## Secrets

Set these in the repository's Settings → Secrets and variables → Actions. Every job
that needs a secret skips itself when the secret is missing.

| Secret | Used by |
|---|---|
| `TESTINGBOT_KEY`, `TESTINGBOT_SECRET` | `cloud.yml` |
| `MOBILENEXT_API_KEY` | `cloud.yml` |
| `SAUCE_USERNAME`, `SAUCE_ACCESS_KEY` | `cloud.yml` |
| `DD_API_KEY` | `pr.yml` (Datadog upload) |
| `ANTHROPIC_API_KEY` | `ai-triage.yml` |

Pull requests from forks get no secrets. That is GitHub's rule and it is the right one.

## Making the checks required

In Settings → Branches, protect `main` and require `rules`, `android-smoke` and
`ios-smoke`. From then on nobody, person or agent, can merge code that breaks a
framework rule or a smoke test.

## Reports

Every job uploads `mobilewright-report/` and `test-results/` as an artifact. Download
it and run `npx mobilewright show-report <folder>`.

## Running in Docker

Mobilewright's Dockerfile builds a Linux image with the `mobilewright` CLI. It is useful for
cloud runs on any CI system, because the container needs no Android SDK. It cannot run an
iPhone simulator (the container is Linux).

`ghcr.io/mobile-next/mobilewright` is not publicly pullable yet ("unauthorized", 2026-12-10),
so build the image from mobile-next's Dockerfile, in a clone of their repository:

```bash
docker build --build-arg MOBILEWRIGHT_VERSION=1.0.1 -t mobilewright:1.0.1 .
```

Then, from this repository's root:

```bash
docker run --rm -v "$(pwd):/home/mwuser" -e MW_TARGET=testingbot \
  -e TESTINGBOT_KEY -e TESTINGBOT_SECRET --entrypoint npx mobilewright:1.0.1 \
  mobilewright test ./tests --project=android --grep @smoke
```

`--entrypoint npx` matters: the image's own `mobilewright` plus this repo's `node_modules`
gives two copies of Playwright Test, and every spec fails with "Playwright Test did not
expect test.describe() to be called here". Run from this repository on 2026-12-10 (Apple
silicon, node_modules installed on macOS, TestingBot Android): it ran normally, with the
same results as without Docker (see docs/VERIFIED.md, 24 and 41).
