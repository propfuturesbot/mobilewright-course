# Running on cloud devices

The tests do not change. One environment variable picks where the phones are:

```bash
MW_TARGET=testingbot npm run test:smoke
```

`src/config/targets.ts` turns that into a driver and a list of projects. Nothing else
in the framework knows which provider is in use.

## Providers

Status checked on 2026-12-09 against Mobilewright 1.0.1. "Installs" means npm accepts
the provider's driver next to Mobilewright 1.0.1. No provider has been run from this
repository yet: each needs an account.

| `MW_TARGET` | Devices | Driver package | Installs with 1.0.1 | Notes |
|---|---|---|---|---|
| `local` | simulators, emulators, USB phones | built in | yes | default |
| `testingbot` | emulators, simulators, real | `@testingbot/mobilewright-driver` 0.8.0 | yes | The only one with simulators, so iOS needs no signed app |
| `saucelabs` | real | `@saucelabs/mobilewright-driver` 0.1.1 | yes | Needs Sauce's Enterprise plan; Android 13+ |
| `mobilenext` | real | `@mobilewright/driver-mobilenext` (ships with Mobilewright) | yes | Uploads the HTML report to mobilenext.ai |
| `browserstack` | real | `@browserstack/mobilewright` 0.1.1 | **no** | Its package still requires Mobilewright below 0.1.0 |
| `testmu` | real | `@testmuai/mobilewright` 0.1.0 | **no** | Same; also in beta, and apps must be uploaded first |

For BrowserStack and TestMu the code path is written in `targets.ts`, but the package
is not a dependency of this repository. When they publish a version that supports
Mobilewright 1.x: `npm i -D <package>` and it works. Until then you can force the
install with `--legacy-peer-deps`, at your own risk.

## iPhones in a cloud need a signed app

A real iPhone only installs an app signed with an Apple developer certificate (an
`.ipa`). The demo app ships an Android `.apk` and an iPhone **simulator** build, and
no `.ipa`, because signing needs your own Apple developer account.

So, out of the box:

- TestingBot runs both platforms (Android emulator + iPhone simulator).
- Real-device providers run Android only.
- To add real iPhones: build and sign an `.ipa`, then set `IOS_IPA=path/to/app.ipa`.

## Environment variables

See `.env.example`. Each provider needs only its own keys. `MW_WORKERS` sets how many
devices run at once (default 2 in a cloud, 1 locally).

## What is slower in a cloud

Every command crosses the internet, so `targets.ts` raises the action and assertion
timeouts from 5 to 30 seconds for cloud targets. Do not raise them in tests.

## Features that depend on the provider

Geolocation, clearing app data and WebViews are not supported the same way everywhere.
When a provider cannot do something, Mobilewright raises an "unsupported" error. Skip
that test for that target; do not delete it.
