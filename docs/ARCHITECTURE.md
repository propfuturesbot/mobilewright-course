# Architecture

This document explains how the framework is built and why. Read it before you add a screen, a flow or a test.

- [Five ways to organise mobile tests](#five-ways-to-organise-mobile-tests)
- [What this framework is](#what-this-framework-is)
- [The six layers](#the-six-layers)
- [Where does X go?](#where-does-x-go)
- [One test, layer by layer](#one-test-layer-by-layer)
- [Cross-platform strategy](#cross-platform-strategy)
- [State strategy](#state-strategy)

## Five ways to organise mobile tests

| Architecture | Idea | Good for | Breaks down when |
| --- | --- | --- | --- |
| Flat scripts | Every test finds and taps elements itself | Learning, spikes, under 20 tests | A test ID changes and 40 tests need editing |
| Screen Object Model | One class per screen holds its locators and actions | Most teams, most apps | Multi-screen tasks get copied between tests |
| Screens + Flows | Screen objects, plus a layer for tasks that cross screens | Apps with real user journeys | Flows grow assertions and turn into hidden tests |
| Screenplay | Actors perform tasks made of small interactions | Very large suites, many roles | The team is small; the ceremony costs more than it saves |
| Fixture-injected | The runner builds objects and hands them to tests by name | Any of the above, on a Playwright-style runner | Fixtures depend on each other in ways nobody can follow |

The first four answer "where does the code live?". The fifth answers "how does a test get it?". They combine.

### 1. Flat scripts

```ts
import { test, expect } from '@mobilewright/test';

test('signs in', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
});
```

- **Strengths:** nothing to learn; the test shows everything it does.
- **Weaknesses:** locators and test data are repeated in every file. One renamed test ID means many edits.
- **Use it when:** you are learning the tool, proving an idea, or the suite will stay tiny. The early course lessons use this style on purpose.

### 2. Screen Object Model

The mobile name for the Page Object Model. One class per screen.

```ts
export class LoginScreen extends BaseScreen {
  get email() { return this.id('login-email'); }
  get password() { return this.id('login-password'); }
  get submit() { return this.id('login-submit'); }

  async signIn(user: User): Promise<void> {
    await this.email.fill(user.email);
    await this.password.fill(user.password, { mask: true });
    await this.submit.tap();
  }
}
```

- **Strengths:** a locator lives in one place. Tests read as actions on screens.
- **Weaknesses:** "add a drink to the cart" touches three screens. Without another layer, every test repeats those steps.
- **Use it when:** you have more than a handful of tests. This is the default starting point for a company.

### 3. Screens + Flows

Screen objects stay small. A flow class holds tasks that cross screens.

```ts
export class OrderFlow {
  async addFromMenu(drink: Drink, size: Size = 'Small'): Promise<void> {
    await this.menu.openItem(drink);
    await this.item.expectLoaded();
    await this.item.choose(size);
    await this.item.add();
    await this.item.goBack();
    await this.menu.expectLoaded();
  }
}
```

- **Strengths:** tests read like the business task. A changed journey is fixed in one flow.
- **Weaknesses:** flows attract assertions. A flow that checks results is a test nobody can see in the report.
- **Use it when:** your app has journeys (sign in, order, pay) that many tests need as setup.

### 4. Screenplay

Tests are written as actors performing tasks. Each task is built from small interaction objects.

```ts
// Illustration only. This framework does not use Screenplay.
await actor.attemptsTo(
  SignIn.as(users.standard),
  AddToCart.the(menu.latte).inSize('Large'),
  PlaceOrder.andConfirm(),
);
await actor.shouldSee(OrderNumber.isShown());
```

- **Strengths:** very reusable. Scales to hundreds of tasks and several user roles in one test.
- **Weaknesses:** many small classes. New team members need days to become productive. Stack traces are deep.
- **Use it when:** the suite is very large, several teams share it, and you have people to maintain the pattern. Not before.

### 5. Fixture-injected

The runner creates objects and passes them to a test that asks for them by name.

```ts
import { test, expect, links, menu } from '../../src/fixtures';

test('a link opens one drink', async ({ device, itemScreen }) => {
  await device.openUrl(links.item(menu.masalaChai.id));
  await expect(itemScreen.name).toHaveText(menu.masalaChai.name);
});
```

- **Strengths:** no `new MenuScreen(...)` in tests. Only what a test asks for is built. Setup and teardown sit next to the object.
- **Weaknesses:** a long chain of fixtures that depend on fixtures is hard to debug.
- **Use it when:** your runner supports it. Mobilewright's runner is built on Playwright Test, so it does.

## What this framework is

**Screens + Flows, injected with fixtures.**

Why this combination:

- **Screen objects** keep every locator in one place. That is the cheapest protection against app changes.
- **Flows** exist because Brew Stop, like most apps, has journeys that are setup for other tests.
- **Fixtures** remove construction code from tests and give every test the right phone's objects.
- **Not Screenplay**, because a team can learn this framework in a day. Screenplay would take a week and solve a problem the suite does not have.

## The six layers

```mermaid
flowchart TD
  T["tests/&lt;feature&gt;/*.spec.ts"] --> F["6 Fixtures<br/>src/fixtures"]
  F --> FL["5 Flows<br/>src/flows"]
  F --> S["4 Screen objects<br/>src/screens"]
  F --> D["3 Test data<br/>src/data"]
  FL --> S
  FL --> D
  FL --> U["2 Utils<br/>src/utils"]
  S --> D
  S --> U
  D --> C["1 Config<br/>src/config"]
  CFG["mobilewright.config.ts"] --> C
```

**The import rule:** a layer may import from layers below it, never from layers above it. Tests import from `src/fixtures` (and, for a rare helper, `src/utils`). Nothing in `src/` imports from `tests/`.

### Layer 1: Config (`src/config`)

`env.ts` is the only file that reads `process.env`. It loads `.env` if one exists and exports one typed `env` object: the target, app paths, bundle ID, test accounts and reporting switches.

`targets.ts` turns `env.target` into a driver and a list of projects. `MW_TARGET=local` means simulators and emulators on this machine. The other values (`testingbot`, `saucelabs`, `mobilenext`, `browserstack`, `testmu`) select a cloud provider. A provider's package is loaded only when that provider is chosen.

Rules:

- No other file reads `process.env`.
- A missing required variable fails at start-up with a message that names the variable.
- Tests never know which target is in use.

### Layer 2: Utils (`src/utils`)

Helpers that know nothing about Brew Stop's screens.

| File | Holds |
| --- | --- |
| `platform.ts` | The `Platform` type and `byPlatform(os, { ios, android })` |
| `dialogs.ts` | `answerDialog` (wait, trigger, answer, return what it said) and `answerPermissionPrompts` |
| `deeplinks.ts` | `links`: every deep link the app understands |

Rules:

- No imports from screens, flows or fixtures.
- A util is small and does one thing.

### Layer 3: Test data (`src/data`)

| File | Holds |
| --- | --- |
| `users.ts` | `users.standard`, `users.locked`, `users.unknown` |
| `menu.ts` | Known drinks with ids and prices, `counts`, `money()`, `priceOf()` |
| `places.ts` | Coordinates and the store the app should find there |

Rules:

- Tests ask for data by role or name (`users.locked`, `menu.latte`), never by typing a literal.
- Account values come from `env`, so CI can supply different ones.
- Expected prices are computed with `priceOf()`, not typed as `'$5.00'`.

### Layer 4: Screen objects (`src/screens`)

One class per screen, all extending `BaseScreen`. `TabBar` is a component shared by every signed-in screen.

`BaseScreen` gives each screen:

- `id(testId)`: find by test ID. It is the only way screens locate elements.
- `loadedMarker`: the test ID of an element that is visible exactly when the screen is ready.
- `expectLoaded()`: waits for that marker.
- `os`: `'ios'` or `'android'`, for the rare platform difference.

Rules (also written at the top of `base.screen.ts`):

1. Locators are getters that return a `Locator`. They never wait and never assert.
2. Actions do one user action and return nothing (dialog actions return what the dialog said).
3. No assertions except `expectLoaded()`. Tests decide what "correct" means.
4. Locators use test IDs. Text is for assertions in tests.

### Layer 5: Flows (`src/flows`)

A flow is a business task that crosses screens.

| Flow | Methods |
| --- | --- |
| `AuthFlow` | `signInThroughForm(user)`, `startSignedIn()` |
| `OrderFlow` | `addFromMenu(drink, size)`, `startWithCart(drinks)`, `openCart()` |

Rules:

- A flow gets the app into a state. It does not check the thing a test is about.
- A flow may call `expectLoaded()`, because the next step needs the screen.
- Each flow method is wrapped in `test.step(...)`, so the report shows the task by name.

### Layer 6: Fixtures (`src/fixtures/index.ts`)

The one import every test uses:

```ts
import { test, expect, users, menu, places, links, money, priceOf, counts } from '../../src/fixtures';
```

It extends Mobilewright's `test` with:

| Fixture | What you get |
| --- | --- |
| `os` | `'ios'` or `'android'` |
| `loginScreen`, `menuScreen`, `itemScreen`, `cartScreen`, `storesScreen`, `settingsScreen`, `helpScreen` | Screen objects |
| `tabs` | The tab bar |
| `auth`, `order` | Flows |

Mobilewright's own fixtures (`screen`, `device`, `app`, `platform`, `deviceType`) are still available.

It also exports `webExpect` for assertions inside a WebView page.

Rules:

- Tests never write `new SomeScreen(...)`.
- A new screen or flow is registered here once.

### Tests (`tests/<feature>/*.spec.ts`)

One folder per feature: `auth`, `menu`, `cart`, `stores`, `settings`, `help`, `navigation`. Every test has a tag: `@smoke` (runs on every pull request) or `@regression` (runs nightly).

## Where does X go?

| You need to add | It goes in |
| --- | --- |
| A new locator | A getter on the screen object in `src/screens` |
| A new screen | A new `*.screen.ts` extending `BaseScreen`, then one line in `src/fixtures/index.ts` |
| A task that crosses screens | A method on a flow in `src/flows` |
| A platform difference | Inside the screen object's action, using `this.os` or `byPlatform` |
| A test account | `src/config/env.ts` (the values) and `src/data/users.ts` (the role) |
| A known product, price or place | `src/data` |
| A deep link | `src/utils/deeplinks.ts` |
| A new environment variable | `src/config/env.ts` and `.env.example` |
| A new cloud provider | A `case` in `src/config/targets.ts`, the name in the `Target` type in `env.ts` |
| A check of app behaviour | A test in `tests/<feature>/` |

## One test, layer by layer

The worked example is the first test in `tests/cart/order.spec.ts`:

```ts
test('a customer orders a drink from the menu', { tag: ['@smoke'] }, async ({ auth, order, itemScreen, menuScreen, cartScreen }) => {
  await auth.startSignedIn();

  await menuScreen.openItem(menu.latte);
  await itemScreen.choose('Large');
  await expect(itemScreen.price).toHaveText(priceOf(menu.latte, 'Large'));
  await itemScreen.add();
  await expect(itemScreen.addedMessage).toHaveText(`Added Large ${menu.latte.name} to your cart`);

  await order.openCart();
  await expect(cartScreen.total).toHaveText(priceOf(menu.latte, 'Large'));

  const dialog = await cartScreen.placeOrderAnd('accept');
  expect(dialog.title).toBe('Place order?');
  await expect(cartScreen.orderNumber).toContainText('Order #');
});
```

What happens:

1. **Config.** `mobilewright.config.ts` calls `resolveTarget()`. With no `MW_TARGET`, it returns two local projects, so the test runs once on the iPhone simulator and once on the Android emulator.
2. **Fixtures.** The test asks for `auth`, `order`, `itemScreen`, `menuScreen` and `cartScreen`. The runner builds them, and the screens and device they depend on. `storesScreen` is not asked for, so it is not built.
3. **Flow.** `auth.startSignedIn()` opens `links.signedIn` (a util) with `device.openUrl` and waits for the menu's `loadedMarker`.
4. **Screen objects.** `menuScreen.openItem(menu.latte)` scrolls to `menu-item-5` and taps it. `menu.latte` comes from the data layer.
5. **Data.** `priceOf(menu.latte, 'Large')` computes `'$5.00'`. The test holds no magic number.
6. **Test.** The `expect` lines are in the test, not in a screen or flow. They are what this test is about.
7. **Util.** `cartScreen.placeOrderAnd('accept')` calls `answerDialog`. It starts waiting for the dialog, then taps "Place order", then presses the positive button and returns the dialog's title.

Dialog detection for this app's alerts is not yet verified on a device, on either platform.

## Cross-platform strategy

One test file runs on both phones. Four things make that work.

1. **Test IDs first.** React Native's `testID` becomes the accessibility identifier on iOS and the resource-id on Android. `getByTestId` reads both. Text and labels differ between platforms far more often than IDs do.
2. **The `os` fixture.** Every screen object receives `'ios'` or `'android'`. Tests can ask for `os` too, but a test that branches on it is a warning sign.
3. **Differences live inside screen actions.** The example is `ItemScreen.goBack()`:

   ```ts
   /** Android has a hardware Back button; iPhones do not, so we use the on-screen one. */
   async goBack(): Promise<void> {
     if (this.os === 'android') await this.screen.goBack();
     else await this.back.tap();
   }
   ```

   The test calls `itemScreen.goBack()` and never learns there was a difference.
4. **`byPlatform` for values.** When only a value differs, not the steps:

   ```ts
   const allow = byPlatform(os, { ios: 'Allow While Using App', android: 'While using the app' });
   ```

When a test cannot run on one platform, skip it with a reason. `tests/auth/first-launch.spec.ts` does this for real iPhones.

## State strategy

Mobilewright restarts the app before each test. Brew Stop keeps the cart and the signed-in user in memory, so each test starts signed out with an empty cart. Two things survive a restart: the "welcome banner was seen" flag and a remembered user (only if "Remember me" was on).

**Start in a state with a deep link, not with taps.**

| You want to start | Use |
| --- | --- |
| Signed in, on the menu | `auth.startSignedIn()` |
| With drinks already in the cart | `order.startWithCart([menu.espresso, menu.butterCroissant])` |
| On one drink, settings, stores or help | `device.openUrl(links.item(id))`, `links.settings`, `links.stores`, `links.help` |

A link that needs a signed-in user signs the demo user in first.

**Sign in through the form only in tests about signing in.** `auth.signInThroughForm()` is used in `tests/auth/login.spec.ts`. Everywhere else, a deep link is faster, and a broken login form then fails one test, not all of them.

**`app.clearData()` for first-launch behaviour.** It resets saved data and permissions on Android and on iPhone simulators. It throws on a real iPhone, so `first-launch.spec.ts` skips there. A device also keeps data between runs, so only clear data in a test that is about first launch.

**Tests are independent.** No test relies on another having run. Any test can run alone, in any order, on any worker.
