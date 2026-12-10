# CLAUDE.md

Guidance for AI agents (Claude Code, and Codex through AGENTS.md) working in this repository.

## What this is

A Mobilewright test framework for iOS and Android. One suite runs on both phones.
The app under test is Brew Stop (`demo-app/`, React Native). `course/` holds the
video course that teaches this framework; leave it alone unless asked.

## Commands

```bash
npm run check            # ALWAYS before you say you are done: types + framework rules + lesson format
npm run test:smoke       # fast tests, both phones
npm run test:android     # everything on the Android emulator
npm run test:ios         # everything on the iPhone simulator
npx mobilewright test tests/cart/order.spec.ts --project=android   # one file, one phone
npx mobilewright devices # which phones are connected
npm run report           # open the last HTML report
```

A phone must already be running. Mobilewright does not start simulators or emulators.

## The layers (import only downwards)

| # | Layer | Folder | Holds | Must not |
|---|---|---|---|---|
| 1 | Config | `src/config` | environment variables, device targets | be imported by screens or flows for anything but `env` |
| 2 | Utils | `src/utils` | dialogs, deep links, platform helpers | know about Brew Stop's screens |
| 3 | Data | `src/data` | users, menu items, places | contain logic beyond formatting |
| 4 | Screens | `src/screens` | locators and single actions, one class per screen | assert, or use text locators |
| 5 | Flows | `src/flows` | tasks that cross screens | assert |
| 6 | Fixtures | `src/fixtures` | the `test` every spec imports | hold test logic |
| 7 | Tests | `tests/<feature>` | behaviour and assertions | locate elements or build objects |

Full explanation: `docs/ARCHITECTURE.md`. Reasons for each rule: `docs/BEST-PRACTICES.md`.

## Rules (the checker enforces these; do not work around it)

- Tests import only from `src/fixtures`.
- Tests never call `screen.getBy…`. A new element means a new getter in a screen object.
- Screens find elements with `this.id('<test id>')`. If an element has no test ID, stop
  and tell the user which element needs one. Do not fall back to text or coordinates.
- No `sleep`, `waitForTimeout` or `setTimeout`. Assertions wait by themselves.
- Screens and flows do not call `expect` (only `BaseScreen.expectLoaded`).
- Every test has a tag: `@smoke` (runs on every pull request) or `@regression`.
- Account details come from `users.<role>`; prices from `menu` and `priceOf`. No literals.
- Only `src/config` reads `process.env`. Deep links live in `src/utils/deeplinks.ts`.
- Passwords are typed with `fill(value, { mask: true })`.
- A reviewed exception is marked on its line with `// framework-allow <rule id>: reason`.

## How to work

- To learn what the app does, read the screen as text (`mobile_list_elements_on_screen`
  or `mobilewright-cli snapshot`). Use screenshots only when layout matters; they cost far more.
- Start tests in the state they need with a deep link (`auth.startSignedIn()`,
  `order.startWithCart([...])`). Use the sign-in form only in tests about signing in.
- A new or changed test must pass 3 times in a row on a local phone before you report it done.
- If a test fails because the app is wrong, do not bend the assertion. Report a probable bug:
  the step, what was expected, what happened.
- Never commit, push, or change CI secrets. Leave changes in the working tree.
- Never call `app.clearData()` outside `tests/auth/first-launch.spec.ts`.

## Skills

| Skill | Use it when |
|---|---|
| `/explore-app` | You need to learn a feature and list its scenarios before automating |
| `/write-test` | You have a scenario and need a test inside this framework |
| `/add-screen` | The app has a screen with no screen object yet |
| `/review-test` | Checking a test (yours or a person's) before a pull request |
| `/map-framework` | You, or a new team member, need to understand the framework |
| `/triage-failure` | A test run failed and you need to say why |

## Facts that are easy to get wrong

- Mobilewright 1.0.1, built on Playwright's test runner. Imports: `@mobilewright/test`.
- `getByTestId` reads the iOS accessibility identifier and the Android resource-id.
- On iOS `getByText` matches the label, because iOS does not report text separately.
- `screen.goBack()` is Android only. `ItemScreen.goBack()` hides the difference.
- `app.clearData()` throws on a real iPhone.
- Elements inside the help page are web elements: use `helpScreen.page()` and `webExpect`.
- Demo accounts and deep links: `src/data/users.ts`, `src/utils/deeplinks.ts`.
