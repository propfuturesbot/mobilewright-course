# Glossary and unwritten rules

Built from src/, tests/, tools/check-framework.mjs and docs/.
Every entry names the file where the word shows up.

## Part 1: the words

### Layers and code

- **Layer**: one of the folders the code is stacked in; a
  layer imports only from layers below it.
  `docs/ARCHITECTURE.md`
- **Screen object**: one class per app screen, holding its
  locators and single actions.
  `src/screens/login.screen.ts`
- **BaseScreen**: the parent of every screen object; it
  gives `id()`, `loadedMarker`, `expectLoaded()` and `os`.
  `src/screens/base.screen.ts`
- **`this.id()`**: shorthand for "find by test ID", the
  only way screens are meant to locate elements.
  `src/screens/base.screen.ts`
- **Test ID**: React Native's `testID`; iOS reports it as
  the accessibility identifier, Android as the resource-id.
  `docs/ARCHITECTURE.md`
- **Locator**: a getter (or small method) on a screen that
  returns an element finder; it never waits or asserts.
  `src/screens/cart.screen.ts`
- **Action**: a screen method that does one user action,
  like `choose(size)` or `add()`.
  `src/screens/item.screen.ts`
- **Loaded marker**: the test ID that is on screen exactly
  when the screen is ready.
  `src/screens/base.screen.ts`
- **`expectLoaded()`**: waits for the loaded marker; the
  one assertion a screen or flow may make.
  `src/screens/base.screen.ts`
- **Component**: a screen object for a part shared by many
  screens; the tab bar is the only one.
  `src/screens/tab-bar.ts`
- **Flow**: a task that crosses screens, like "start with
  these drinks in the cart"; it sets up, it never checks.
  `src/flows/order.flow.ts`
- **`test.step`**: wraps a flow method so the report shows
  the task by name, like "Sign in as demo@...".
  `src/flows/auth.flow.ts`
- **Fixture**: something a test asks for by name, like
  `cartScreen`, built for the right phone by the runner.
  `src/fixtures/index.ts`
- **`os`**: the fixture that says `'ios'` or `'android'`;
  screens receive it too.
  `src/fixtures/index.ts`
- **`screen`, `device`, `app`**: Mobilewright's own
  fixtures: the phone's UI, the phone, and the app.
  `tests/navigation/deep-links.spec.ts`
- **`deviceType`**: Mobilewright fixture: `simulator`,
  `emulator` or `real`.
  `tests/auth/first-launch.spec.ts`
- **WebView**: a web page shown inside the app; the help
  page is one.
  `src/screens/help.screen.ts`
- **`page()`**: returns the help page's web content, where
  web selectors like `#thanks` work.
  `src/screens/help.screen.ts`
- **`webExpect`**: Playwright's `expect`, for assertions
  on elements inside a WebView.
  `src/fixtures/index.ts`

### Test data

- **Role (user)**: a test account named by what it is for:
  `users.standard`, `users.locked`, `users.unknown`.
  `src/data/users.ts`
- **`menu`**: known drinks, each with the app's id, name
  and price, like `menu.latte`.
  `src/data/menu.ts`
- **Drink, Size**: the data types for a menu item and for
  `'Small' | 'Medium' | 'Large'`.
  `src/data/menu.ts`
- **`priceOf()`**: the price the app should show for a
  drink, size and quantity, already formatted.
  `src/data/menu.ts`
- **`money()`**: formats a number the way the app shows
  money, like `$5.00`.
  `src/data/menu.ts`
- **`counts`**: how many items each menu category holds.
  `src/data/menu.ts`
- **`places`**: coordinates, and the store the app should
  find from each.
  `src/data/places.ts`
- **Magic number**: a price or count typed as a literal in
  a test; the data layer exists to remove them.
  `docs/BEST-PRACTICES.md`

### Utils

- **Deep link**: a `brewstop://` address that opens a
  screen in a known state.
  `src/utils/deeplinks.ts`
- **`links`**: every deep link the app understands, like
  `links.signedIn` and `links.cart([ids])`.
  `src/utils/deeplinks.ts`
- **Navigator**: opens deep links, and taps Open on iOS's
  "Open in 'Brew Stop'?" prompt.
  `src/utils/navigator.ts`
- **`answerDialog`**: starts waiting for a dialog, taps,
  answers it, and returns what it said.
  `src/utils/dialogs.ts`
- **DialogSeen**: what a dialog said: type, title,
  message and buttons.
  `src/utils/dialogs.ts`
- **`answerPermissionPrompts`**: answers every permission
  prompt for the rest of a test.
  `src/utils/dialogs.ts`
- **`byPlatform`**: picks a value by platform, so a value
  difference needs no `if`.
  `src/utils/platform.ts`
- **"Save Password?" sheet**: iOS's offer after sign-in
  that hides the app; a screen action dismisses it.
  `src/screens/login.screen.ts`

### Config and running

- **`env`**: the typed object with every setting; the only
  code that reads environment variables builds it.
  `src/config/env.ts`
- **`.env`**: a local file of settings, loaded if present;
  CI uses secrets instead.
  `src/config/env.ts`
- **Target**: where the phones are, chosen with
  `MW_TARGET`: `local` or a cloud provider.
  `src/config/env.ts`
- **`resolveTarget()`**: turns the target into a driver,
  projects, timeouts and a worker count.
  `src/config/targets.ts`
- **Driver**: the package that talks to a cloud's phones,
  loaded only when that cloud is chosen.
  `src/config/targets.ts`
- **Project**: one platform's run of the suite, `ios` or
  `android`; one test runs once per project.
  `src/config/targets.ts`
- **Worker**: one test process; locally there is one per
  phone (`MW_WORKERS`, default 2).
  `src/config/targets.ts`
- **Bundle ID**: the app's id on the phone,
  `com.mwcourse.brewstop` by default.
  `src/config/env.ts`
- **Build name**: the label a run gets in cloud dashboards
  (`MW_BUILD`, or `ci-<run id>`).
  `src/config/env.ts`
- **`mask`**: an option on `fill()` that hides the typed
  value in report step titles.
  `src/screens/login.screen.ts`

### Tags, CI and reports

- **`@smoke`**: the tag for tests whose failure means the
  app is broken for everyone; runs on every pull request.
  `docs/BEST-PRACTICES.md`
- **`@regression`**: the tag for every other test; runs
  nightly.
  `docs/BEST-PRACTICES.md`
- **Shard**: one slice of the suite on one CI machine,
  like `--shard=2/3`.
  `docs/CI.md`
- **Blob report**: a shard's raw results (`MW_BLOB=1`),
  merged afterwards with `merge-reports`.
  `docs/REPORTING.md`
- **Allure**: an optional report with history across runs
  (`ALLURE=1`).
  `docs/REPORTING.md`
- **View tree**: the screen's elements as JSON, saved when
  a test fails; it shows whether a test ID was there.
  `docs/REPORTING.md`
- **Flaky**: a test that fails, then passes on its retry;
  treated as a bug.
  `docs/BEST-PRACTICES.md`
- **`--repeat-each`**: runs a test many times in a row to
  prove it is stable.
  `docs/BEST-PRACTICES.md`
- **`test.fixme`**: marks a test as known broken on a
  platform, with a reason; it does not run there.
  `tests/stores/nearest-store.spec.ts`
- **`test.skip`**: skips a test where it can never work,
  like clearing data on a real iPhone.
  `tests/auth/first-launch.spec.ts`
- **Known issue**: a numbered, verified problem with the
  tools or phones, and its workaround.
  `docs/VERIFIED.md`
- **mobilecli**: the program Mobilewright runs to control
  phones; its daemon causes several known issues.
  `docs/VERIFIED.md`

### The checker

- **`npm run check`**: types, framework rules and lesson
  format; must pass before any pull request.
  `docs/ONBOARDING.md`
- **Rule id**: the checker's short name for a rule; a
  failure prints it, like `[C3]`.
  `tools/check-framework.mjs`
- **T1-T8**: test rules: import only fixtures (T1), no
  locating (T2), no fixed waits (T3), no coordinates
  (T4), no `.only` (T5), no account literals (T6), no
  `new ...Screen` (T7), a tag on every test (T8).
  `tools/check-framework.mjs`
- **S1, S2**: screen rules: no `expect` outside
  `base.screen.ts` (S1), no `getByText` (S2).
  `tools/check-framework.mjs`
- **F1**: flows do not call `expect`.
  `tools/check-framework.mjs`
- **C1-C3**: only `src/config` reads `process.env` (C1);
  `brewstop://` only in `deeplinks.ts` (C2); `openUrl`
  only in `navigator.ts` (C3).
  `tools/check-framework.mjs`
- **`framework-allow`**: a comment on a line that marks
  one reviewed exception to one rule id.
  `tools/check-framework.mjs`

### Scenarios and agents

- **Scenario**: one thing a user does and what should
  happen, written before any code.
  `docs/scenarios/README.md`
- **Scenario ID**: a feature prefix and a number, like
  `ORD-002`; never reused.
  `docs/scenarios/README.md`
- **Priority**: P1 (becomes `@smoke`), P2 (`@regression`)
  or P3 (nice to have).
  `docs/scenarios/README.md`
- **Status**: Automated, Not automated, Blocked or Won't
  automate, each with a reason where needed.
  `docs/scenarios/README.md`
- **Skill**: a Markdown recipe an agent runs by name, like
  `/write-test`.
  `docs/AI-WORKFLOW.md`
- **Mobile MCP**: a tool server an agent calls to read and
  drive a phone.
  `docs/AI-WORKFLOW.md`
- **`mobilewright-cli`**: a command-line way for an agent
  to read a screen; prints Mobilewright code per action.
  `docs/AI-WORKFLOW.md`

## Part 2: unwritten rules

Conventions the code follows that CLAUDE.md,
docs/BEST-PRACTICES.md and docs/ARCHITECTURE.md do not
state. An agent inferred these from patterns; each one
names the file to check it against.

1. **A dialog action is named `<verb>And(answer)`.** It
   takes `'accept' | 'dismiss'` and returns the
   DialogSeen: `placeOrderAnd`, `clearAnd`,
   `signOutAnd`. The docs say dialog actions return
   something; the name is not written down.
   `src/screens/cart.screen.ts:29`,
   `src/screens/settings.screen.ts:29`
2. **Assert a dialog's message, never its title.** Both
   specs that check a dialog carry the same comment:
   Android reports the title as empty. The docs still
   show `expect(dialog.title)` as the good example.
   `tests/cart/order.spec.ts:17`,
   `tests/settings/settings.spec.ts:35`
   (docs/BEST-PRACTICES.md:151 says the opposite)
3. **One `test.describe` per spec file, named for the
   feature in plain words:** 'Ordering', 'Settings',
   'Nearest store'.
   `tests/cart/order.spec.ts:3`
4. **Data for prices and accounts; literals for words.**
   Prices, counts and emails come from data, but text the
   app shows is typed as is: 'Your cart is empty',
   'Name saved'.
   `tests/cart/order.spec.ts:38`
5. **A wrong-input case is a spread of a real role.** A
   bad password is `{ ...users.standard, password: ... }`,
   not a new account.
   `tests/auth/login.spec.ts:11`
6. **A fixed element is a getter; a repeated one is a
   method that takes data.** `item(drink)`,
   `lineTotal(drink, size)`: the test ID is built from
   `drink.id`, never from a raw number in the test.
   `src/screens/cart.screen.ts:15`
7. **Size defaults to 'Small'**, in screen methods and
   flows alike, matching the cart deep link's size.
   `src/screens/cart.screen.ts:16`,
   `src/utils/deeplinks.ts:9`
8. **Getters are nouns; actions are verbs, and the action
   gets the longer name** when both exist: `search` and
   `searchFor`, `findNearest` and `findNearestStore`,
   `placeOrder` and `placeOrderAnd`.
   `src/screens/menu.screen.ts:10`,
   `src/screens/stores.screen.ts:6`
9. **Text the app shows as feedback ends in `Message`:**
   `emptyMessage`, `addedMessage`, `savedMessage`,
   `deniedMessage`, `errorMessage`, `receivedMessage`.
   `src/screens/stores.screen.ts:11`
10. **The loaded marker is usually `<screen>-title`**
    (`cart-title`, `menu-title`, `login-title`, ...).
    The exceptions are `item-name` and `tab-menu`.
    `src/screens/cart.screen.ts:6`,
    `src/screens/item.screen.ts:5`
11. **The phone's own UI is found by role and name, and
    tapped only if it shows.** iOS prompts have no test
    ID, so the code waits briefly with
    `.then(() => true).catch(() => false)` and moves on.
    `src/utils/navigator.ts:23`,
    `src/screens/login.screen.ts:36`
12. **`fixme` for "should work, does not yet"; `skip` for
    "can never work".** A fixme line has a dated "Known
    issue" comment, points to docs/VERIFIED.md and says
    when to remove it.
    `tests/help/help-webview.spec.ts:4`,
    `tests/auth/first-launch.spec.ts:7`
13. **A start state shared by a whole file goes in
    `beforeEach`:** open the deep link, then wait for the
    screen.
    `tests/settings/settings.spec.ts:4`
14. **A test reads start, act, check, with a blank line
    between each part.**
    `tests/cart/order.spec.ts:33`
15. **Data-driven tests loop over a data object, and one
    case carries `@smoke`;** the rest are `@regression`.
    `tests/stores/nearest-store.spec.ts:14`
16. **A workaround comment names the platform and the
    reason, and often what did not work.** "On Android an
    open keyboard covers the tab bar".
    `src/screens/tab-bar.ts:12`,
    `src/screens/settings.screen.ts:19`

### Read these with care

These were inferred, not quoted. Two places where the code
does not match its own docs:

- `OrderFlow.openCart()` has no `test.step`, although
  docs/ARCHITECTURE.md says every flow method has one.
  `src/flows/order.flow.ts:42`
- `byPlatform` is documented but no file calls it.
  `src/utils/platform.ts:5`
