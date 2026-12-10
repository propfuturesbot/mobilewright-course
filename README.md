# Mobilewright framework for iOS and Android

A test framework built on [Mobilewright](https://mobilewright.dev) 1.0.1: one suite that
runs on an iPhone and an Android phone, locally or on cloud devices, with CI, reporting
and AI-agent guidance included. It tests Brew Stop, a small coffee-ordering app in
`demo-app/`, and it is built so you can swap in your own app.

> Status: the code type-checks and passes its own rule checks. See "What has been
> verified" at the bottom for what has and has not run on a real phone.

## Course resources

Taking the Udemy course? Everything you need is in this repository:

- **The framework and its tests**: `src/`, `tests/`, `tools/`, `docs/` (this README explains them).
- **The code for every lecture**: [`course/lessons/`](course/lessons/), one folder per lecture
  (for example `06-02-your-first-test/test.spec.ts`).
- **Exercises**: [EXERCISES.md](EXERCISES.md), one small task per lecture, each linked to its code.
- **The Brew Stop app, ready to install**: [`apps/`](apps/) (`BrewStop.apk` for Android,
  `BrewStop-sim.zip` for the iPhone simulator), so you never have to build it.

Clone it once at the start: `git clone https://github.com/propfuturesbot/mobilewright-course.git`
(or use **Code → Download ZIP** on GitHub).

## Quick start

1. Set up your machine: [Mac](docs/SETUP-MAC.md) or [Windows](docs/SETUP-WINDOWS.md).
2. Start an iPhone simulator and an Android emulator.
3. Then:

```bash
npm ci
npx mobilewright doctor     # is everything installed?
npx mobilewright devices    # can it see the phones?
npm run test:smoke          # the fast tests, on both phones
npm run report              # open the HTML report
```

## What is in the box

```
src/
  config/     where the phones are and how to reach them (local or a cloud)
  utils/      dialogs, deep links, platform helpers
  data/       test users, menu items, places
  screens/    one class per app screen: locators and single actions
  flows/      tasks across screens: sign in, order a drink
  fixtures/   the `test` that every spec imports
tests/        behaviour, by feature; tagged @smoke or @regression
tools/        the rule checker and the app build script
.github/      CI: pull-request smoke, nightly regression, cloud, AI triage
.claude/      skills that teach AI agents this framework
docs/         architecture, best practices, setup, CI, cloud, reporting, adopting
demo-app/     Brew Stop (React Native / Expo), the app under test
apps/         Brew Stop, already built for Android and the iPhone simulator
course/       the video course that teaches all of this
```

## A test

```ts
import { test, expect, menu, priceOf } from '../../src/fixtures';

test('changing the quantity changes the total', { tag: ['@regression'] }, async ({ order, cartScreen }) => {
  await order.startWithCart([menu.espresso]);

  await cartScreen.increase(menu.espresso);

  await expect(cartScreen.total).toHaveText(priceOf(menu.espresso, 'Small', 2));
});
```

It runs unchanged on both phones, and on cloud devices with `MW_TARGET=testingbot`.

## Commands

| Command | Does |
|---|---|
| `npm test` | every test, both phones |
| `npm run test:smoke` / `test:regression` | by tag |
| `npm run test:ios` / `test:android` | one platform |
| `npm run check` | types + framework rules + lesson format; run before every pull request |
| `npm run report` | open the last HTML report |
| `ALLURE=1 npm test && npm run allure` | Allure report |
| `MW_TARGET=<provider> npm test` | cloud devices ([docs/CLOUD.md](docs/CLOUD.md)) |
| `npm run build:apps` | rebuild the demo app (you rarely need this) |

## Read next

| If you want to | Read |
|---|---|
| understand the design | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| write good tests | [docs/BEST-PRACTICES.md](docs/BEST-PRACTICES.md) |
| use this for your company's app | [docs/ADOPTING.md](docs/ADOPTING.md) |
| join a team that uses it | [docs/ONBOARDING.md](docs/ONBOARDING.md) |
| work with Claude Code or Codex | [docs/AI-WORKFLOW.md](docs/AI-WORKFLOW.md), [CLAUDE.md](CLAUDE.md) |
| set up CI | [docs/CI.md](docs/CI.md) |
| run on cloud devices | [docs/CLOUD.md](docs/CLOUD.md) |
| see reports | [docs/REPORTING.md](docs/REPORTING.md) |
| contribute | [CONTRIBUTING.md](CONTRIBUTING.md) |
| follow the course | [course/COURSE.md](course/COURSE.md) |

## What has been verified

See [docs/VERIFIED.md](docs/VERIFIED.md). It lists, honestly, what has run where.
