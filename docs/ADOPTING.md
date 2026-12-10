# Use this framework for your company's app

The framework is built around a demo app, Brew Stop. This guide shows what to keep, what to replace, and in what order.

## What to keep, what to replace

| Part | Keep or replace | Notes |
| --- | --- | --- |
| `mobilewright.config.ts` | Keep | Change timeouts or reporters only if you need to |
| `src/config/targets.ts` | Keep | Edit device names and OS versions to match what you support |
| `src/config/env.ts` | Edit | Your bundle ID, app paths and test accounts |
| `src/utils/platform.ts`, `dialogs.ts` | Keep | They know nothing about Brew Stop |
| `src/utils/deeplinks.ts` | Replace | Your app's links |
| `src/data/*` | Replace | Your users, products and places |
| `src/screens/base.screen.ts` | Keep | The rules every screen follows |
| `src/screens/*.screen.ts` | Replace | One class per screen of your app |
| `src/flows/*` | Replace | Your journeys |
| `src/fixtures/index.ts` | Edit | Register your screens and flows |
| `tests/` | Replace | Keep one Brew Stop test as a reference until yours pass |
| `.github/workflows/`, `tools/` | Keep | Change secrets and schedules |
| `docs/`, `CLAUDE.md`, `AGENTS.md`, `.claude/skills/` | Keep and edit | Replace Brew Stop names with yours; the rules stay |
| `demo-app/`, `apps/`, `course/` | Delete | Not part of your framework |

## Day 1

- [ ] Copy the repository. Delete `demo-app/` and `course/`.
- [ ] Follow [SETUP-MAC.md](SETUP-MAC.md) or [SETUP-WINDOWS.md](SETUP-WINDOWS.md) and run the Brew Stop smoke tests once, so you know the tooling works.
- [ ] Get a build of your app for each platform: an `.apk` for Android, and a simulator build (`.app` zipped) for iOS.
- [ ] Set these in `.env` (see `.env.example`):

  ```
  APP_BUNDLE_ID=com.yourcompany.yourapp
  ANDROID_APP=builds/YourApp.apk
  IOS_SIM_APP=builds/YourApp-sim.zip
  TEST_USER_EMAIL=...
  TEST_USER_PASSWORD=...
  ```

  If your Android package name and iOS bundle ID differ, set `bundleId` per project in `src/config/targets.ts`.
- [ ] Open your app with `npx mobilewright inspect` and look at the sign-in screen. Note which elements have test IDs.
- [ ] Write `src/screens/login.screen.ts` for your app and one test: a user signs in.
- [ ] Run it three times on both platforms.

## Week 1

- [ ] Send the developers the request below for test IDs and deep links.
- [ ] Write screen objects for the three or four screens your most important journey touches.
- [ ] Write one flow for that journey.
- [ ] Write five to ten `@smoke` tests. Stop there.
- [ ] Turn on the pull-request workflow in CI. See [CI.md](CI.md).
- [ ] Create dedicated test accounts. Never use a real person's account.
- [ ] Agree the rules in [BEST-PRACTICES.md](BEST-PRACTICES.md) with the team, and edit them where your team differs.
- [ ] Update `CLAUDE.md` and `AGENTS.md` with your app's name, screens and links, so coding agents follow your conventions.

Only after the smoke tests have been stable for a week, add `@regression` tests and a cloud provider.

## Asking developers for test IDs and deep links

Tests are only as stable as the app's test IDs. Ask early, and make the request small and specific.

**What to ask for**

- A test ID on every element a user taps, types into or reads a result from.
- A naming rule: `screen-element`, lower case, hyphens. For lists, end with the item's id: `menu-item-5`.
- Deep links that open the app in a state: signed in, on a given screen, with given data.
- WebView inspection enabled in test builds.

**How each platform sets a test ID**

| App built with | Developer writes |
| --- | --- |
| React Native | `testID="login-submit"` |
| SwiftUI | `.accessibilityIdentifier("login-submit")` |
| UIKit | `view.accessibilityIdentifier = "login-submit"` |
| Jetpack Compose | `Modifier.testTag("login-submit")` with `testTagsAsResourceId = true` |
| Android Views | `android:id="@+id/login_submit"` |
| Flutter | `Key('login-submit')` (debug builds) |

**Request template**

```
Title: Test IDs for the checkout screen

We are automating checkout on iOS and Android. These elements have no
stable identifier, so the tests would have to find them by text, which
breaks on every copy change.

Please add these test IDs:

| Element                 | Test ID            |
|-------------------------|--------------------|
| Total amount            | cart-total         |
| Place order button      | cart-checkout      |
| Order number on success | order-number       |

Also useful: a deep link that opens the cart with given item ids, for
test builds only, e.g. yourapp://cart?add=1,5

It is a one-line change per element and does not affect users.
Screenshots attached.
```

## Moving from Appium or Maestro

Do not rewrite everything at once. Run both side by side.

1. **Leave the old suite alone.** It keeps running in CI as before.
2. **Add this framework next to it**, in its own folder with its own `package.json` if the repository is not a Node project.
3. **Write new tests here only.** No new tests in the old framework.
4. **Port the smoke tests first.** They are few, valuable and run most often.
5. **Port a feature when you touch it.** When an old test breaks because the app changed, rewrite it here and delete the old one.
6. **Track the count.** A simple table of features, with tests in the old and new suites, is enough.
7. **Remove the old suite** when what is left is not worth keeping.

What usually carries over:

| From | Carries over | Does not |
| --- | --- | --- |
| Appium | Accessibility IDs (they are the same test IDs), page objects' structure, test data | Explicit waits, desired capabilities, XPath selectors |
| Maestro | Test IDs, the list of flows to cover | YAML files; rewrite them as tests and flows |

## What not to change

- **The import direction.** Layers import downwards only. See [ARCHITECTURE.md](ARCHITECTURE.md).
- **One place for `process.env`.** Keep it in `src/config/env.ts`.
- **Assertions in tests.** Do not move them into screens or flows.
- **Test IDs as the way screens find elements.**
- **Retries off locally.** Hiding flakiness on your own machine only delays the fix.
- **`npm run check` in CI.** It is what keeps people and agents inside the rules.
