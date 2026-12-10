# Mobilewright: iOS and Android Test Automation, from Zero to Agentic AI

The complete course structure. Every lecture listed here becomes one folder in
`course/lessons/` and follows [LESSON-FORMAT.md](LESSON-FORMAT.md).

Verified against Mobilewright **1.0.1**. Items marked **Verify on device** have not yet been
run on a phone and must be checked before the lecture is recorded.

## Who this course is for

- Manual testers moving into automation who have never written a mobile test.
- Web testers who know Playwright, Selenium or Cypress and have been asked to cover the mobile app.
- Mobile test engineers on Appium, Maestro or Detox who want to see the Playwright-style alternative.
- Developers who want their team's AI coding agent to write and maintain mobile tests properly.

## What you need

- A computer with 16 GB of memory and about 40 GB of free disk space.
- Basic comfort with a terminal: changing folder, running a command.
- No TypeScript needed. Section 5 teaches what the course uses, and you can skip it if you know it.
- No mobile testing experience needed.

## Mac and Windows

| Your computer | Android | iOS |
| --- | --- | --- |
| Mac | On your machine (emulator) | On your machine (simulator) |
| Windows 11 | On your machine (emulator) | On a cloud device (section 4 shows how) |
| Linux | Through Docker (section 29) | On a cloud device |

iOS simulators only run on macOS. That is Apple's rule, not Mobilewright's. Windows students
write exactly the same tests and run the iOS half on a cloud phone. Every test in the course
is written once and runs on both platforms.

## The app we test

Every lecture uses **Brew Stop**, a small coffee-ordering app built for this course
(`demo-app/`). The built apps are in `apps/`, so you never have to build it yourself.

| Screen | What it teaches | A few of its test IDs |
| --- | --- | --- |
| Login | Fields, buttons, errors, a spinner, a first-launch banner | `login-email`, `login-password`, `login-submit`, `login-error`, `welcome-banner` |
| Menu | A 40-item scrolling list, search, filters, long-press | `menu-search`, `menu-count`, `menu-item-1`, `menu-filter-tea` |
| Item | Size choice, price, add to cart | `item-size-large`, `item-price`, `item-add` |
| Cart | Quantity buttons, totals, system confirm dialogs | `cart-plus-1-small`, `cart-total`, `cart-checkout`, `order-number` |
| Stores | Location permission prompt and geolocation | `stores-find`, `stores-nearest-name`, `stores-denied` |
| Settings | Text field, switches, sign-out dialog | `settings-name`, `settings-marketing`, `settings-signout` |
| Help | A web page inside the app (WebView) | `help-webview`, and `#fb-name`, `#fb-send` inside the page |

Deep links: `brewstop://login`, `brewstop://login?as=demo`, `brewstop://menu`, `brewstop://item/5`,
`brewstop://cart?add=1,201`, `brewstop://stores`, `brewstop://settings`, `brewstop://help`.
Demo account: `demo@brewstop.app` / `coffee123`. Locked account: `locked@brewstop.app`.

## How every lecture is taught

Each lecture is 4 to 8 minutes and has five beats:

1. **Hook.** A real problem, never "in this lecture we will".
2. **Analogy.** One picture the student already knows.
3. **Code, narrated.** Code appears a few lines at a time. While it types, the narration says
   what it does, why we write it this way, and what the important method does. Code never
   types in silence.
4. **Run on both phones.** iPhone on the left, Android on the right, same test.
5. **Remember.** Two to four points, collected into a cheat sheet for each section.

Every section ends with a quiz and one hands-on exercise.

## All sections

| Part | # | Section | Lectures | Time |
| --- | --- | --- | --- | --- |
| Part 1: Foundations | 1 | Welcome and the 10-minute demo | 5 | 24 min |
|  | 2 | Mobile testing from zero | 6 | 33 min |
|  | 3 | Setup on Mac | 7 | 37 min |
|  | 4 | Setup on Windows, and the iOS-on-cloud path | 7 | 36 min |
|  | 5 | Just enough TypeScript (skippable) | 8 | 46 min |
|  | 6 | Your first test | 7 | 38 min |
|  | 7 | Locators | 8 | 44 min |
|  | 8 | Actions and gestures | 9 | 46 min |
|  | 9 | Assertions and auto-waiting | 9 | 45 min |
|  | 10 | Inspector, Codegen and screenshots | 5 | 26 min |
| Part 2: The test runner | 11 | Configuration and projects: one suite, two phones | 7 | 39 min |
|  | 12 | Hooks, fixtures, timeouts, retries, parallelism and tags | 10 | 53 min |
| Part 3: Real device features | 13 | Deep links, dialogs, geolocation and app data | 8 | 45 min |
|  | 14 | WebViews | 7 | 37 min |
|  | 15 | Debugging and flaky tests | 7 | 38 min |
| Part 4: A company-grade framework | 16 | Test architectures compared | 8 | 46 min |
|  | 17 | Building the framework layer by layer | 12 | 1h 12m |
|  | 18 | Automating the Brew Stop suite | 8 | 47 min |
|  | 19 | Guardrails | 7 | 35 min |
| Part 5: Agentic AI | 20 | AI basics in 30 minutes | 6 | 32 min |
|  | 21 | Mobile MCP: an agent drives the phone | 8 | 42 min |
|  | 22 | The Agent CLI and the write-tests skill | 8 | 42 min |
| Part 6: Claude Code as your test engineer | 23 | Teaching Claude Code your framework | 8 | 45 min |
|  | 24 | Discovering scenarios with Claude Code | 7 | 40 min |
|  | 25 | From scenario to automated test | 8 | 46 min |
| Part 7: New to a company | 26 | Understanding an unfamiliar framework with Claude Code | 8 | 42 min |
|  | 27 | Your first test in someone else's framework | 6 | 31 min |
|  | 28 | CI guardrails for humans and agents | 6 | 28 min |
| Part 8: Scale | 29 | CI/CD with GitHub Actions | 11 | 1h 03m |
|  | 30 | Cloud providers | 11 | 1h 00m |
|  | 31 | Reporting and observability | 7 | 41 min |
|  | 32 | AI failure triage in CI | 6 | 35 min |
| Part 9: Capstone | 33 | Capstone, interview questions and what is next | 9 | 53 min |
| **Total** | | | **254** | **23h 07m** |

Times are video only. Quizzes and exercises add roughly 8 to 10 hours of practice.

---

# Part 1: Foundations

## Section 1: Welcome and the 10-minute demo

**Goal:** See the whole course in one demo, and know exactly what you will be able to do at the end.

**Analogy:** A film trailer. You see the best scenes first, then we go back and learn how each one was made.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 1.1 | One test, two phones | demo | 5 | A sign-in test runs on an iPhone and an Android phone side by side from one file. |
| 1.2 | An AI agent writes the next test | demo | 6 | An agent explores Brew Stop, writes a cart test, and it passes on both phones. |
| 1.3 | What you will build | concept | 4 | The course map: basics, runner, device features, framework, AI agents, CI, cloud. |
| 1.4 | How to take this course | concept | 3 | The five beats, the exercises, the repo, the cheat sheets, and the Mac and Windows paths. |
| 1.5 | Mobilewright, Appium, Maestro, Detox: an honest comparison | concept | 6 | Where each tool fits, and where Mobilewright is still young. |

**Example**

```ts
import { test, expect } from '@mobilewright/test';

test('signs in and sees the menu', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toHaveText('Hi Demo, what would you like?');
});
```

**Remember**
- One test file runs on iOS and Android.
- An agent can write tests, and you stay the reviewer.
- Mobilewright is new: strong on Playwright-style tests, and some features are still on its roadmap.

**Quiz and exercise:** Three questions on what the course covers. Exercise: clone the course repo and open `apps/` to see the two app files.

## Section 2: Mobile testing from zero

**Goal:** Understand what an emulator, a simulator and a real device are, and how a test on your computer controls an app on a phone.

**Analogy:** Mobilewright is a remote control. The accessibility tree is the directory in a building lobby: it lists every room, so you can find one without walking every corridor.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 2.1 | Why automate mobile testing at all | concept | 4 | What gets checked by hand today, what that costs, and what automation can and cannot replace. |
| 2.2 | Emulator, simulator, real device | concept | 6 | What each one is, when to use which, and why iOS simulators need a Mac. |
| 2.3 | How a test talks to a phone | concept | 6 | Test, runner, driver (mobilecli), device. What travels in each direction. |
| 2.4 | The accessibility tree | demo | 7 | The app's screen as a tree of elements with roles, labels and IDs. The same screen on both platforms. |
| 2.5 | Native, React Native, Flutter, WebView: what Mobilewright supports | concept | 5 | The supported app types, and the notes for each (Flutter needs a debug build for full support). |
| 2.6 | What makes a mobile test flaky | concept | 5 | Timing, animations, system dialogs, leftover app data. Each one is fixed later in the course. |

**Example**

```text
iOS      button   label="Sign in"   identifier="login-submit"
Android  button   text="Sign in"    resource-id="login-submit"
```

**Remember**
- Simulator is iOS, emulator is Android, and a real device is a phone you can hold.
- Tests find elements through the accessibility tree, not through pixels.
- The same element has different names for its properties on each platform. Mobilewright hides most of that.

**Quiz and exercise:** Five questions. Exercise: for three apps on your own phone, say whether you would test them on an emulator, a simulator or a real device, and why.

## Section 3: Setup on Mac

**Goal:** A Mac that can run both phones, the course repo installed, and a green check from the doctor.

**Analogy:** A pilot's pre-flight checklist. You check everything on the ground so nothing surprises you in the air.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 3.1 | What we are installing and why | concept | 4 | Node, Xcode, Java, Android SDK: what each one is for. |
| 3.2 | Node and the course repo | demo | 5 | Install Node 22.12 or newer, clone the repo, `npm install`. |
| 3.3 | Xcode and your first iPhone simulator | demo | 7 | Install Xcode and its command line tools, create and boot a simulator. |
| 3.4 | Java, the Android SDK and your first emulator | demo | 8 | Install a JDK, the SDK, set `ANDROID_HOME`, create and start an emulator. |
| 3.5 | `doctor` and `devices` | demo | 5 | Read the doctor's report line by line and fix a failing check. List the booted devices. |
| 3.6 | Install Brew Stop on both phones | demo | 4 | How `installApps` puts the app on each device, and how to do it by hand. |
| 3.7 | Your editor | demo | 4 | VS Code, TypeScript hints, running a test from the terminal. |

**Example**

```bash
npx mobilewright doctor
npx mobilewright devices
```

**Remember**
- Mobilewright does not start a simulator or emulator for you. Boot one first.
- `npx mobilewright doctor` is the first thing to run when anything is wrong.
- Android needs `ANDROID_HOME` set and `adb` on your PATH.

**Quiz and exercise:** Four questions. Exercise: break one thing on purpose (close the emulator), run `doctor` and `devices`, and read what changed.

## Section 4: Setup on Windows, and the iOS-on-cloud path

**Goal:** A Windows 11 machine running Android tests locally, and a working way to run the iOS half on a cloud phone.

**Analogy:** You own a car for daily trips and rent a van the day you need one. Android is the car. The cloud iPhone is the van.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 4.1 | What works on Windows and what does not | concept | 3 | Android locally, iOS on cloud devices, and why. |
| 4.2 | Node, Java and Android Studio with winget | demo | 7 | The three installs from PowerShell. |
| 4.3 | Environment variables and PATH | demo | 6 | `ANDROID_HOME`, platform-tools and emulator on PATH, and why a new terminal is needed. |
| 4.4 | Emulator hardware acceleration | demo | 5 | Turning on the Windows Hypervisor Platform, and what to do if the emulator is slow. |
| 4.5 | First Android test on Windows | demo | 5 | `doctor`, `devices`, and the sign-in test passing. |
| 4.6 | Your iOS path: a cloud iPhone | demo | 7 | The same test on a cloud iPhone by changing one line of config. Full detail is in section 30. |
| 4.7 | PowerShell and Mac commands side by side | concept | 3 | `$env:KEY="value"` and `export KEY=value`, and the callout card used in later lectures. |

**Example**

```powershell
winget install OpenJS.NodeJS.LTS
winget install Microsoft.OpenJDK.17
winget install Google.AndroidStudio
npx mobilewright doctor
```

**Remember**
- On Windows: Android on your machine, iOS on a cloud device.
- After changing an environment variable, open a new terminal.
- "Unsupported platform: win32-x64" means your Mobilewright is too old. Upgrade it.

**Verify on device:** the whole section must be recorded on a real Windows 11 machine. Which cloud provider is cheapest for students to run iOS on has not been confirmed.

**Quiz and exercise:** Four questions. Exercise: run the sign-in test on your Android emulator and take a screenshot of the green result.

## Section 5: Just enough TypeScript (skippable)

**Goal:** Read and write every line of TypeScript the course uses, and nothing more.

**Analogy:** A phrasebook for a holiday, not a language degree. You learn the forty sentences you will really say.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 5.1 | Should you skip this section? | concept | 2 | A ten-line test. If you can read it, skip ahead. |
| 5.2 | Values, variables and strings | demo | 6 | `const`, `let`, text, numbers, template strings. |
| 5.3 | Functions and arrow functions | demo | 6 | Writing and calling a function, and the short arrow form used in every test. |
| 5.4 | Objects and arrays | demo | 6 | `{ latitude, longitude }`, lists, and pulling values out with `{ screen }`. |
| 5.5 | `async` and `await` | demo | 7 | Why phone commands take time, and what goes wrong without `await`. |
| 5.6 | Imports, exports and files | demo | 5 | Sharing code between files. |
| 5.7 | Types: the editor catching your mistakes | demo | 6 | Type hints, a simple `type`, and reading a red squiggle. |
| 5.8 | Classes in ten minutes | demo | 8 | A class with a constructor and methods. Needed for screen objects in Part 4. |

**Example**

```ts
const user = { email: 'demo@brewstop.app', password: 'coffee123' };

async function signIn(screen: Screen) {
  await screen.getByTestId('login-email').fill(user.email);
}
```

**Remember**
- `await` means "finish this before the next line".
- `{ screen }` pulls one named thing out of an object.
- A red squiggle in the editor is a bug found before you ran anything.

**Quiz and exercise:** Six questions. Exercise: write a function that takes a price and a size and returns the total, then call it.

## Section 6: Your first test

**Goal:** Write, run and read the report of a real test on both phones.

**Analogy:** A test is a recipe: steps in order, then one taste at the end. Fixtures are a table already set before you sit down.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 6.1 | Anatomy of a test file | concept | 4 | `import`, `test`, the name, the function, `expect`. |
| 6.2 | Your first test | demo | 7 | Sign in to Brew Stop and check the menu. **Scripted: `lessons/06-02-your-first-test`.** |
| 6.3 | The three fixtures: `screen`, `device`, `app` | demo | 6 | What each one is for, and that the app restarts before every test. |
| 6.4 | Running tests | demo | 6 | Run everything, one file, one test by name, one platform with `--project`. |
| 6.5 | Reading a failure | demo | 6 | Break the test on purpose. Read expected and received, the line number, the screenshot. |
| 6.6 | The HTML report | demo | 5 | `--reporter html`, `show-report`, filtering, screenshots on failure. |
| 6.7 | Grouping tests with `describe` | demo | 4 | Organise related tests and share setup. |

**Example**

```bash
npx mobilewright test
npx mobilewright test --project=android
npx mobilewright test -g "signs in"
npx mobilewright show-report
```

**Remember**
- A test is steps, then a check. No check means the test proves nothing.
- The app is restarted before each test, so tests do not depend on each other.
- Always watch a new test fail once, so you know it can.

**Quiz and exercise:** Five questions. Exercise: write "shows an error for a wrong password" and "shows an error for a locked account" (`locked@brewstop.app`, expect "This account is locked").

## Section 7: Locators

**Goal:** Find any element on either platform with a locator that will not break next month.

**Analogy:** A test ID is a passport number: unique and unchanging. Visible text is a nickname: easy to use, but it changes and other people share it.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 7.1 | What a locator is | concept | 4 | A description of how to find an element, looked up fresh each time it is used. |
| 7.2 | `getByTestId` | demo | 5 | Android resource-id and iOS accessibility identifier behind one call. |
| 7.3 | `getByRole` with a name | demo | 6 | Buttons, text fields, switches, headers. How the name is matched. |
| 7.4 | `getByText`, `getByLabel`, `getByPlaceholder` | demo | 6 | Exact and substring matching, and when each is the right choice. |
| 7.5 | What each locator reads on iOS and Android | concept | 6 | The mapping table, and why `getByText` behaves differently on iOS. |
| 7.6 | Narrowing down: `filter`, `first`, `nth`, chaining | demo | 7 | Picking one menu row out of forty. |
| 7.7 | The Inspector | demo | 6 | `npx mobilewright inspect`: pick an element, read the recommended locator, spot duplicates. |
| 7.8 | The locator priority, and when an element has no good locator | concept | 4 | Test ID, then role, then label, then text. Ask developers for an ID before writing a fragile locator. |

**Example**

```ts
await screen.getByTestId('menu-search').fill('latte');
await screen.getByRole('button', { name: 'Show Tea' }).tap();
await expect(screen.getByText('Nothing matches your search')).toBeHidden();
```

**Remember**
- Order of preference: test ID, role, label, text.
- A locator is looked up again every time it is used, so it never goes stale.
- iOS has `tab`, `link` and `alert` roles. Android has `checkbox` and `radio`. Not every role exists on both.
- If nothing stable identifies an element, ask for a test ID. Do not use coordinates.

**Verify on device:** the role name for text fields (`textfield` in the role tables, `textbox` in one docs example); how Brew Stop's radio-style size buttons and tab bar are reported on each platform.

**Quiz and exercise:** Six questions. Exercise: with the Inspector, find a locator for the "Add to cart" button, the Tea filter and the third menu row, then use each in a test.

## Section 8: Actions and gestures

**Goal:** Do everything a finger can do: tap, type, long-press, swipe, scroll, and use the keyboard and hardware buttons.

**Analogy:** Driving lessons. First the pedals and the wheel, then parking, then the motorway.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 8.1 | `tap`, `doubleTap`, `longPress` | demo | 6 | Long-press a menu row to mark it as a favourite. |
| 8.2 | `fill`, `clear` and masked text | demo | 5 | `fill` clears first. `mask: true` keeps secrets out of the report. |
| 8.3 | Switches: `check`, `uncheck`, `setChecked` | demo | 5 | The Remember me and Marketing emails switches, and `toBeChecked`. |
| 8.4 | Scrolling to an element | demo | 6 | `scrollIntoViewIfNeeded` to reach the last item in the 40-item menu. |
| 8.5 | Swiping | demo | 5 | `locator.swipe` and `screen.swipe`, direction and distance. |
| 8.6 | The keyboard | demo | 5 | `screen.keyboard.isVisible()` and `hide()`, and when the keyboard covers a button. |
| 8.7 | Hardware buttons and Back | demo | 5 | `pressButton('HOME')`, and `goBack()` which is Android only. A helper that works on both. |
| 8.8 | Reading values: `getText`, `getValue`, `count` | demo | 4 | When reading is right, and why asserting is usually better. |
| 8.9 | Multi-touch and coordinates: the last resort | demo | 5 | `screen.gesture` and `screen.tap(x, y)`. They do not wait, so use them rarely. |

**Example**

```ts
await screen.getByTestId('menu-item-1').longPress();
await screen.getByTestId('menu-item-212').scrollIntoViewIfNeeded();
await screen.getByTestId('menu-item-212').tap();
await expect(screen.getByTestId('item-name')).toHaveText('Scone');
```

**Remember**
- `fill` replaces what is in the field. It does not add to it.
- Scroll to an element with `scrollIntoViewIfNeeded`, not with a fixed number of swipes.
- `goBack()` is Android only. iPhones have no Back button.
- Coordinate taps do not wait and break on a different screen size.

**Verify on device:** `keyboard.hide()` behaviour on the iOS simulator; whether the keyboard covers `login-submit` on small screens; how a favourite's star shows up in the row's label on each platform.

**Quiz and exercise:** Five questions. Exercise: add the last bakery item to the cart in the Large size and check the price.

## Section 9: Assertions and auto-waiting

**Goal:** Check results in a way that waits for the app, and never write a sleep.

**Analogy:** A good waiter watches your table and comes when you put your fork down. A bad waiter sets a timer.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 9.1 | What an assertion is | concept | 3 | Steps prove you pressed buttons. Assertions prove the app did the right thing. |
| 9.2 | Auto-waiting: why we never write sleep | demo | 8 | The sign-in spinner and the menu loading text. **Scripted: `lessons/09-02-auto-waiting-no-sleeps`.** |
| 9.3 | State assertions | demo | 6 | `toBeVisible`, `toBeHidden`, `toBeEnabled`, `toBeDisabled`, `toBeChecked`. |
| 9.4 | Text and value assertions | demo | 6 | `toHaveText`, `toContainText`, `toHaveValue`, regular expressions, `ignoreCase`. |
| 9.5 | `not`, and the two assertions that pass when nothing is there | demo | 4 | `toBeHidden` and `not.toBeVisible` against a missing element. |
| 9.6 | Counting: `toHaveCount` | demo | 4 | The number of rows after a search. |
| 9.7 | Plain value assertions do not wait | demo | 5 | `toBe`, `toEqual` and friends, and the bug of reading too early. |
| 9.8 | `expect.poll` for anything else | demo | 5 | Retrying your own function until it returns the right value. |
| 9.9 | Soft assertions | demo | 4 | `expect.soft` to check several things and report all failures at once. |

**Example**

```ts
await screen.getByTestId('menu-search').fill('latte');
await expect(screen.getByTestId('menu-count')).toHaveText('6 items');
await screen.getByTestId('menu-search').fill('zzz');
await expect(screen.getByTestId('menu-empty')).toBeVisible();
```

**Remember**
- Never write a sleep. It is always too long or too short.
- Locator assertions retry for five seconds by default. Plain value assertions check once.
- A timeout is a limit, not a delay.
- Assert, do not read and compare.

**Verify on device:** `expect.soft` on locator assertions (the docs show it for `poll`; the changelog says it was added).

**Quiz and exercise:** Six questions. Exercise: test that the Sign in button is disabled until both fields have text.

## Section 10: Inspector, Codegen and screenshots

**Goal:** Use the built-in tools to record a first draft of a test, and know what to clean up afterwards.

**Analogy:** Codegen is a dictation machine. It writes down what you did, word for word. You still have to edit it into something worth reading.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 10.1 | Recording a test with Codegen | demo | 7 | `npx mobilewright codegen`: tap through the cart flow and watch the code appear. |
| 10.2 | Adding assertions and device actions in Codegen | demo | 5 | Assert text, assert value, Set location, Open URL, the view tree. |
| 10.3 | Cleaning up recorded code | demo | 6 | Replace `.nth()` and coordinates, add meaning to names, remove repeated steps. |
| 10.4 | Screenshots | demo | 5 | `screen.screenshot`, `locator.screenshot`, and the `screenshot` option for failures. |
| 10.5 | Turning animations off | demo | 3 | `animations: 'off'` for steadier screenshots and faster runs. |

**Example**

```ts
await screen.screenshot({ path: 'cart.png' });
const badge = await screen.getByTestId('cart-total').screenshot();
```

**Remember**
- Codegen gives a first draft, not a finished test.
- Any `screen.tap(x, y)` or `.nth()` in recorded code is a sign that an element needs a better locator.
- Screenshots on failure are on by default and are attached to the report.

**Verify on device:** how video recording is configured. The docs and roadmap mention video in the HTML report but no config option is documented.

**Quiz and exercise:** Three questions. Exercise: record "clear the cart" with Codegen, then rewrite it by hand using test IDs.

---

# Part 2: The test runner

## Section 11: Configuration and projects: one suite, two phones

**Goal:** Understand every line of `mobilewright.config.ts`, and run one suite on iOS and Android, alone or together.

**Analogy:** One recipe, two kitchens. The recipe is the test. Each project is a kitchen with its own oven.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 11.1 | The config file | demo | 6 | `defineConfig`, `platform`, `bundleId`, `testDir`, `testMatch`. |
| 11.2 | Choosing a device | demo | 6 | `deviceName`, `deviceType`, `osVersion`, `deviceId`. |
| 11.3 | Installing the app: `installApps` | demo | 5 | An `.apk` for Android, a zipped `.app` for the iOS simulator, an `.ipa` for a real iPhone. |
| 11.4 | Projects: iOS and Android in one config | demo | 7 | Two projects, shared settings at the top, `--project` to run one. |
| 11.5 | Overriding settings with `test.use` | demo | 5 | Per file and per test, and which options must be set at file level. |
| 11.6 | When a test must differ by platform | demo | 6 | The `platform` fixture, `test.skip` for one platform, and keeping the difference in a helper. |
| 11.7 | Both phones at the same time | demo | 4 | `workers: 2` with two booted devices. |

**Example**

```ts
import { defineConfig } from 'mobilewright';

export default defineConfig({
  bundleId: 'com.mwcourse.brewstop',
  projects: [
    { name: 'ios', use: { platform: 'ios', deviceName: /iPhone/, installApps: 'apps/BrewStop-sim.zip' } },
    { name: 'android', use: { platform: 'android', installApps: 'apps/BrewStop.apk' } },
  ],
});
```

**Remember**
- Shared settings go at the top. Platform settings go in each project.
- `npx mobilewright test` runs every test once per project.
- Keep platform differences in one helper, not scattered through the tests.

**Quiz and exercise:** Five questions. Exercise: add a third project that runs only the tests in `tests/smoke` on a second Android emulator.

## Section 12: Hooks, fixtures, timeouts, retries, parallelism and tags

**Goal:** Control how the suite runs: setup and clean-up, time limits, retries, running in parallel, and choosing which tests to run.

**Analogy:** Workers are supermarket checkout lanes. Each lane has one cashier, and each worker has one phone. Opening more lanes only helps if you have more cashiers.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 12.1 | `beforeEach` and `afterEach` | demo | 5 | Shared setup, and clean-up that runs even when a test fails. |
| 12.2 | `beforeAll`, `afterAll` and why to use them rarely | demo | 4 | Shared state between tests and the problems it causes. |
| 12.3 | Writing your own fixture | demo | 8 | `test.extend` to give every test a signed-in app. The base of the framework in Part 4. |
| 12.4 | The five timeouts | concept | 6 | Test, action, expect, app launch, install: what each limits and its default. |
| 12.5 | Retries and what "flaky" means in the report | demo | 6 | `retries`, passed, flaky and failed, `--fail-on-flaky-tests`. |
| 12.6 | Parallelism: workers and `fullyParallel` | demo | 6 | Workers equal devices. Serial and parallel modes inside a file. |
| 12.7 | Tags and `--grep` | demo | 5 | `@smoke` and `@regression`, running one group, excluding another. |
| 12.8 | `skip`, `only`, `fixme` and `forbidOnly` | demo | 4 | Temporary switches, and the CI flag that stops `only` being committed. |
| 12.9 | Steps: `test.step` | demo | 4 | Named steps that make a long test readable in the report. |
| 12.10 | The command line, end to end | demo | 5 | Every flag you will use, and the exit codes CI depends on. |

**Example**

```ts
test('places an order', { tag: '@smoke' }, async ({ screen, device }) => {
  await test.step('open a cart with two items', async () => {
    await device.openUrl('brewstop://cart?add=1,201');
  });
  await expect(screen.getByTestId('cart-total')).toHaveText('$5.00');
});
```

**Remember**
- Workers equal devices. Two workers need two phones.
- A retry that passes marks the test as flaky. Flaky is a warning, not a success.
- Clean up in `afterEach`, because it runs when the test fails.
- `--grep @smoke` runs a tagged group.

**Quiz and exercise:** Seven questions. Exercise: tag three tests `@smoke`, run only those on Android, then run everything except them.

---

# Part 3: Real device features

## Section 13: Deep links, dialogs, geolocation and app data

**Goal:** Test the things only a phone has: links that open the app, system prompts, location, rotation and stored data.

**Analogy:** A deep link is a taxi to the exact door. Without it, you walk in through the lobby every time.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 13.1 | Deep links: jump straight to a screen | demo | 6 | `device.openUrl('brewstop://item/5')`, and skipping sign-in in `beforeEach`. |
| 13.2 | Testing the links themselves | demo | 5 | A link that fills the cart, and `getForegroundApp` to check which app opened. |
| 13.3 | Dialogs: confirm, cancel and read | demo | 7 | `screen.on('dialog')`, `accept`, `dismiss`, `tap(name)`, `waitForEvent('dialog')` on the Place order dialog. |
| 13.4 | Geolocation: test "near me" without leaving your desk | demo | 8 | `setGeolocation` and the permission prompt. **Scripted: `lessons/13-04-geolocation`.** |
| 13.5 | App data and first-launch screens | demo | 7 | `app.clearData()` brings back the welcome banner and the permission prompt, and where it does not work. |
| 13.6 | Rotation | demo | 4 | `setOrientation('landscape')` and checking the layout still works. |
| 13.7 | Foldable devices | demo | 3 | `device.setFoldState()` on a foldable emulator. |
| 13.8 | Platform differences, in one table | concept | 5 | What is Android only, what is limited on real iPhones, and how to write around it. |

**Example**

```ts
test('cancelling keeps the cart', async ({ screen, device }) => {
  await device.openUrl('brewstop://cart?add=1,201');
  screen.once('dialog', (dialog) => dialog.dismiss());
  await screen.getByTestId('cart-checkout').tap();
  await expect(screen.getByTestId('cart-total')).toHaveText('$5.00');
});
```

**Remember**
- Use a deep link to skip everything that is not what the test is about.
- Answer system dialogs with `accept` and `dismiss`, not by button text.
- `setGeolocation` moves the phone. It does not grant permission.
- `app.clearData()` throws on a real iPhone. Plan first-launch tests around that.

**Verify on device:** whether the location must be set before the app launches; which button `accept` presses on the iOS location prompt (it has three buttons); how React Native `Alert` dialogs are detected on Android (the docs describe detection for Compose dialogs on English devices); `setFoldState` and `setOrientation` on both platforms; geolocation support on each cloud provider.

**Quiz and exercise:** Six questions. Exercise: test that confirming "Clear cart?" shows "Your cart is empty", and that "Keep items" leaves the total unchanged.

## Section 14: WebViews

**Goal:** Test a web page that lives inside the app, using Playwright's own API.

**Analogy:** A shop inside a shopping centre. It is in the same building, but it has its own door, its own staff and its own rules.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 14.1 | What a WebView is, and why native locators are not enough | concept | 4 | Web content inside an app, and what the app must allow for tools to see inside. |
| 14.2 | Getting a page: `getByWebView().page()` | demo | 6 | Open Brew Stop's Help screen and get a Playwright-style page. |
| 14.3 | Web locators and assertions | demo | 7 | `page.locator('#fb-name')`, `getByRole`, and web assertions such as `toHaveText`. |
| 14.4 | `click` or `tap`, `fill` or `pressSequentially` | demo | 6 | A synthetic click against a real touch, and setting a value against typing on the device keyboard. |
| 14.5 | From web back to native | demo | 5 | Send the feedback form and assert the native line `help-received`. |
| 14.6 | One spec for the web browser and the phone | demo | 6 | The same test body run by Playwright in a browser and by Mobilewright in the app. |
| 14.7 | What WebViews cannot do | concept | 3 | No network mocking, page screenshots, downloads or multiple tabs; cross-origin frames fail. |

**Example**

```ts
test('sends feedback from the help page', async ({ screen, device }) => {
  await device.openUrl('brewstop://help');
  const page = await screen.getByWebView({ testId: 'help-webview' }).page();
  await page.locator('#fb-name').fill('Asha');
  await page.locator('#fb-send').tap();
  await expect(page.locator('#thanks')).toHaveText('Thanks, Asha! We got your feedback.');
  await expect(screen.getByTestId('help-received')).toHaveText('Feedback received from Asha about order');
});
```

**Remember**
- Inside a WebView you use web locators. Outside it you use native ones.
- `tap` is a real touch. `click` is a synthetic one.
- The app must be built to allow WebView inspection.

**Verify on device:** whether the committed release builds of Brew Stop expose the WebView (the docs require a debuggable Android build and an iOS development or simulator build; the app sets `webviewDebuggingEnabled`); whether inline HTML works with `getByWebView`; `toBeFocused` is documented as unreliable on Android System WebView.

**Quiz and exercise:** Four questions. Exercise: open the "When are stores open?" question in the help page and assert its answer.

## Section 15: Debugging and flaky tests

**Goal:** Find out why a test failed in minutes, and prove whether a test is flaky before it reaches CI.

**Analogy:** A doctor does not guess. She takes a temperature, orders a test, reads the result, then treats.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 15.1 | A method for debugging | concept | 4 | Read the error, look at the screenshot, look at the view tree, reproduce, change one thing. |
| 15.2 | The view tree on failure | demo | 5 | `viewTree: 'on-failure'` and reading the attached tree to see what was really on screen. |
| 15.3 | Debug logs | demo | 4 | `DEBUG=mw:*` and narrowing to one driver. |
| 15.4 | The five most common errors | demo | 8 | No device, wrong bundle ID, element not found, element not enabled, timeout. Each with its fix. |
| 15.5 | Finding flaky tests | demo | 6 | `--repeat-each=20 --retries=0`, and reading the result. |
| 15.6 | Fixing flakiness at the cause | demo | 7 | Leftover data, animations, shared accounts, order dependence. |
| 15.7 | `doctor` again, and the troubleshooting list | demo | 4 | Environment problems that look like test problems. |

**Example**

```bash
DEBUG=mw:* npx mobilewright test tests/cart --project=android
npx mobilewright test tests/cart --repeat-each=20 --retries=0
```

**Remember**
- Read the whole error before changing anything.
- A test that passes on retry is not fixed.
- Run a new test twenty times before you trust it.

**Quiz and exercise:** Four questions. Exercise: three broken tests are provided. Find and fix the cause of each.

---

# Part 4: A company-grade framework

## Section 16: Test architectures compared

**Goal:** Know the main ways to organise a test suite, what each costs, and why this course picks the one it does.

**Analogy:** A restaurant kitchen. One cook doing everything works for ten customers. For three hundred you need stations: someone preps, someone grills, someone plates, and the waiter never touches the stove.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 16.1 | Why structure matters: the 300-test problem | concept | 5 | One test ID changes and forty files break. What that costs a team. |
| 16.2 | Architecture 1: flat scripts | demo | 5 | Everything in the test. Fine for ten tests, painful at a hundred. |
| 16.3 | Architecture 2: the Screen Object Model | demo | 7 | One class per screen holds its locators and actions. The mobile version of Page Objects. |
| 16.4 | Architecture 3: flows on top of screens | demo | 6 | Business actions such as "sign in" and "order a drink" that span several screens. |
| 16.5 | Architecture 4: Screenplay | concept | 6 | Actors, tasks and questions. Powerful, and heavy for most teams. |
| 16.6 | Architecture 5: fixtures-based | demo | 6 | Screens, flows and data handed to each test by the runner. |
| 16.7 | Side by side: the same test five ways | concept | 6 | Lines of code, what changes when the app changes, how easy it is for a new joiner and for an AI agent. |
| 16.8 | What we pick and why | concept | 5 | Screen objects, flows on top, delivered through fixtures. Seven layers and one rule: import only downwards. |

**Example**

```ts
// Flat script
await screen.getByTestId('login-email').fill('demo@brewstop.app');
await screen.getByTestId('login-password').fill('coffee123', { mask: true });
await screen.getByTestId('login-submit').tap();

// Our framework: the test says what happens, the layers say how
await auth.signInThroughForm(users.standard);
```

**Remember**
- Structure exists so that one change in the app means one change in the tests.
- Tests say what. Flows say in which order. Screens say how.
- Pick the lightest structure that solves your problem. Screenplay is rarely it.

**Quiz and exercise:** Six questions. Exercise: given a 40-line flat test, mark which lines belong in a screen, which in a flow, and which stay in the test.

## Section 17: Building the framework layer by layer

**Goal:** Build each of the framework's seven layers and know what belongs in it and what does not.

**Analogy:** A building. Foundations, then floors, then rooms. Each floor rests only on the ones below it.

| # | Layer | Folder | Holds | Must not |
| --- | --- | --- | --- | --- |
| 1 | Config | `src/config` | Environment variables and device targets | Be read for anything but `env` and `resolveTarget()` |
| 2 | Utils | `src/utils` | Dialogs, deep links, platform helpers | Know about Brew Stop's screens |
| 3 | Data | `src/data` | Users, menu items, places | Contain logic beyond formatting |
| 4 | Screens | `src/screens` | Locators and single actions, one class per screen | Assert, or locate by text |
| 5 | Flows | `src/flows` | Tasks that cross several screens | Assert |
| 6 | Fixtures | `src/fixtures` | The one `test` every spec imports | Hold test logic |
| 7 | Tests | `tests/<feature>` | Behaviour and assertions | Locate elements or build objects |

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 17.1 | The repo layout and the seven layers | concept | 5 | The table above, and the one rule: a layer imports only from layers below it. |
| 17.2 | Layer 1: `src/config/env.ts` | demo | 6 | The only file that reads environment variables. `.env` locally, secrets in CI, `.env.example` as the list of what can be set. |
| 17.3 | Layer 1: `src/config/targets.ts` | demo | 7 | `resolveTarget()` turns `MW_TARGET` into a driver, projects, timeouts and workers. Tests never know where the phones are. |
| 17.4 | Layer 2: `src/utils` | demo | 7 | `links` for deep links, `answerDialog` and `answerPermissionPrompts` for dialogs, `byPlatform` for iOS and Android differences. |
| 17.5 | Layer 3: `src/data` | demo | 6 | `users.standard`, `users.locked`, `users.unknown`; `menu`, `priceOf`, `money`, `counts`; `places`. No magic numbers in tests. |
| 17.6 | Layer 4: `BaseScreen` | demo | 6 | `id()` as the only way to find things, `loadedMarker`, and `expectLoaded()`. |
| 17.7 | Layer 4: writing a screen object | demo | 8 | `LoginScreen`: locators as getters, one action per method, no assertions. |
| 17.8 | Layer 4: the tab bar as a shared component | demo | 4 | `TabBar` is written once and used from every signed-in screen. |
| 17.9 | Layer 5: flows | demo | 7 | `AuthFlow` (`signInThroughForm`, `startSignedIn`) and `OrderFlow` (`addFromMenu`, `startWithCart`, `openCart`), each wrapped in a named step. |
| 17.10 | Layer 6: `src/fixtures` | demo | 8 | `test.extend` hands every test `os`, the seven screens, `tabs`, `auth` and `order`, and re-exports the data. |
| 17.11 | Secrets | demo | 4 | Nothing secret in the repo. Passwords typed with `mask: true`. |
| 17.12 | What goes where: the decision table | concept | 4 | A locator, a wait, a business rule, test data, a deep link: which layer owns each. |

**Example** (`src/screens/login.screen.ts`)

```ts
export class LoginScreen extends BaseScreen {
  protected readonly loadedMarker = 'login-title';

  get email() { return this.id('login-email'); }
  get password() { return this.id('login-password'); }
  get submit() { return this.id('login-submit'); }
  get error() { return this.id('login-error'); }

  /** Fills the form and submits it. Does not wait for the result: the test decides what to expect. */
  async signIn(user: User): Promise<void> {
    await this.email.fill(user.email);
    await this.password.fill(user.password, { mask: true });
    await this.submit.tap();
  }
}
```

**Remember**
- A test ID appears in exactly one place: a getter in its screen object.
- Tests import `test` and `expect` from `src/fixtures`, never from `@mobilewright/test`.
- Screens and flows do not assert. Only `BaseScreen.expectLoaded()` does. Tests decide what "correct" means.
- Only `src/config` reads environment variables, and deep links live only in `src/utils/deeplinks.ts`.

**Quiz and exercise:** Seven questions. Exercise: the Stores screen shows the phone's coordinates. Add a test for it using the existing `storesScreen.coordinates` getter, then add one new getter of your own to a screen object and use it.

## Section 18: Automating the Brew Stop suite

**Goal:** Use the framework to automate a real, tagged suite across every feature of the app.

**Analogy:** The kitchen is built. Now we cook the menu.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 18.1 | Planning the suite: what to automate first | concept | 5 | Risk and frequency. What is smoke, what is regression, what stays manual. |
| 18.2 | Sign-in tests | demo | 6 | `tests/auth`: success, wrong password, locked account, the disabled button, and the first-launch banner with `app.clearData()`. |
| 18.3 | Menu tests | demo | 7 | `tests/menu`: the full list, search, no match, a category filter, scrolling to the last item, a favourite by long-press. |
| 18.4 | Ordering tests | demo | 8 | `tests/cart`: order from the menu, quantities and totals, removing a line, cancelling the confirmation, the cart count on the tab. |
| 18.5 | Store finder tests | demo | 6 | `tests/stores`: one test per entry in `places`, generated in a loop, with the permission prompt answered. |
| 18.6 | Settings and help tests | demo | 6 | `tests/settings` and `tests/help`: renaming, switches, sign-out and cancel, and the WebView form with `webExpect`. |
| 18.7 | Deep link tests | demo | 4 | `tests/navigation`: a link opens one drink, a link fills the cart, and the link opens our app and not another one. |
| 18.8 | Running the suite on both phones and reading the report | demo | 5 | The full run, timings, and what to do with a failure. |

**Example**

```ts
import { test, expect, menu, priceOf } from '../../src/fixtures';

test('cancelling the confirmation keeps the cart', { tag: ['@regression'] }, async ({ order, cartScreen }) => {
  await order.startWithCart([menu.espresso]);

  await cartScreen.placeOrderAnd('dismiss');

  await expect(cartScreen.total).toHaveText(priceOf(menu.espresso));
  await expect(cartScreen.orderNumber).toBeHidden();
});
```

**Remember**
- Automate what is risky and repeated first.
- One test checks one behaviour, and its name says which.
- Every test must pass alone and in any order.
- Start in the state you need with `auth.startSignedIn()` or `order.startWithCart([...])`. Use the form only in tests about signing in.

**Quiz and exercise:** Four questions. Exercise: automate "clearing the cart empties it" with `cartScreen.clearAnd('accept')`, tagged `@regression`, and a second test where the answer is `dismiss`.

## Section 19: Guardrails

**Goal:** Make the framework's rules automatic, so that a tired human or a confident AI agent cannot quietly break them.

**Analogy:** A spell-checker. Nobody has to remember the rules, because the red line appears by itself.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 19.1 | Rules that are not checked are not rules | concept | 4 | Why a written guideline is not enough once a team grows. |
| 19.2 | Typecheck as the first guardrail | demo | 5 | `npm run typecheck` catches a renamed method in every test at once. |
| 19.3 | The framework rule checker | demo | 8 | `npm run lint:framework` runs `tools/check-framework.mjs`. Each rule has an id, a message, and a reason in `docs/BEST-PRACTICES.md`. |
| 19.4 | Reading the rules one by one | demo | 7 | The thirteen rules in the table below, each broken on purpose once. |
| 19.5 | A reviewed exception | demo | 3 | `// framework-allow <rule id>: reason` on the line, and why the reason is compulsory. |
| 19.6 | The review checklist and the `/review-test` skill | concept | 5 | What a reviewer looks for that a script cannot: does the test check the scenario, is the assertion strong. |
| 19.7 | One command before every commit | demo | 3 | `npm run check` runs the typecheck, the framework rules and the lesson-format check. |

| Rule | Applies to | What it stops |
| --- | --- | --- |
| T1 | tests | Importing from anywhere but `src/fixtures` |
| T2 | tests | Locating elements (`screen.getBy…`) in a test |
| T3 | tests, src | Fixed waits: `sleep`, `waitForTimeout`, `setTimeout` |
| T4 | tests, src | Coordinate taps |
| T5 | tests | `test.only` and `describe.only` |
| T6 | tests | Account emails written into a test |
| T7 | tests | Building a screen or flow with `new` |
| T8 | tests | A test with no `@smoke` or `@regression` tag |
| S1 | screens | `expect` in a screen object (except `BaseScreen`) |
| S2 | screens | Locating by text |
| F1 | flows | `expect` in a flow |
| C1 | tests, src | Reading `process.env` outside `src/config` |
| C2 | tests, src | A `brewstop://` link outside `src/utils/deeplinks.ts` |

**Example**

```text
$ npm run lint:framework
  ✗ tests/cart/order.spec.ts:14  [T2] Tests do not locate elements. Add a locator to a screen object.
  ✗ tests/menu/menu.spec.ts:22  [T3] No fixed waits. Use an assertion that waits, or expect.poll.

2 rule violation(s) in 28 files
```

**Remember**
- If a rule matters, a script checks it, and the script gives the rule an id.
- `npm run check` is the same on your machine and in CI.
- An exception is allowed only on one line, with a reason a reviewer can read.
- A script checks form. A reviewer checks meaning.

**Quiz and exercise:** Four questions. Exercise: break T2, T3 and T8 on purpose, read what the checker reports, then fix each the right way.

---

# Part 5: Agentic AI

## Section 20: AI basics in 30 minutes

**Goal:** Understand agents, tools, MCP and skills well enough to use them, with no machine-learning background.

**Analogy:** MCP is a USB-C port for AI. Any agent can plug into any tool that has the port.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 20.1 | A chatbot answers. An agent acts. | concept | 5 | What changes when a model can run tools in a loop. |
| 20.2 | Tools and MCP | concept | 6 | What a tool is, what an MCP server is, and why one server works in many AI clients. |
| 20.3 | Skills and instruction files | concept | 5 | How an agent learns your team's way of working. |
| 20.4 | Tokens, cost and context | concept | 6 | Why screenshots are expensive, why text is cheap, and what that means for testing. |
| 20.5 | Where agents help in testing, and where they do not | concept | 6 | Exploring, drafting, triage: yes. Running every test on every commit: no. |
| 20.6 | Safety rules for agents on devices | concept | 4 | Test accounts only, no secrets in prompts, review before merge. |

**Example**

```json
{
  "mcpServers": {
    "mobile-mcp": { "command": "npx", "args": ["-y", "@mobilenext/mobile-mcp@latest"] }
  }
}
```

**Remember**
- An agent is a model that can use tools, in a loop, until the job is done.
- MCP is the standard plug between agents and tools.
- The agent drafts. You review. The plain test runs in CI.

**Quiz and exercise:** Five questions. No hands-on exercise.

## Section 21: Mobile MCP: an agent drives the phone

**Goal:** Connect an AI agent to a phone and have it explore the app by itself.

**Analogy:** Giving a new colleague the phone and saying "have a look around and tell me what you find".

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 21.1 | Installing Mobile MCP in Claude Code | demo | 5 | The install command and the config it writes. |
| 21.2 | The same server in Codex and Cursor | demo | 5 | One server, several clients. Nothing is tied to one vendor. |
| 21.3 | The tools, by group | concept | 6 | Devices, apps, screen, input, logs and crashes. |
| 21.4 | First exploration | demo | 8 | "Sign in to Brew Stop and tell me what is on the menu screen." Watch each tool call. |
| 21.5 | Elements, not screenshots | demo | 5 | Why listing elements is cheaper and more accurate than looking at a picture. |
| 21.6 | Logs and crashes | demo | 5 | Asking the agent to read device logs after something goes wrong. |
| 21.7 | The official Mobilewright MCP package | demo | 4 | `@mobilewright/mcp`, how it relates to Mobile MCP, and running it against cloud devices. |
| 21.8 | Limits and honest failures | concept | 4 | Where agents get lost, and how to notice. |

**Example**

```text
You:    Open Brew Stop, add a Large Latte to the cart and tell me the total.
Agent:  mobile_launch_app → mobile_list_elements_on_screen → mobile_type_keys → ...
        The cart total is $5.00.
```

**Remember**
- Mobile MCP works in any MCP client.
- Ask the agent to read elements, not screenshots.
- References from a snapshot last only for that session. They never go into a test.

**Verify on device:** the exact relationship between `@mobilewright/mcp` and `@mobilenext/mobile-mcp`, and the full tool list in the current release.

**Quiz and exercise:** Four questions. Exercise: have an agent list every screen of Brew Stop and what each one does.

## Section 22: The Agent CLI and the write-tests skill

**Goal:** Use the lower-cost command-line route for agents, and have an agent write tests that follow Mobilewright's own rules.

**Analogy:** MCP is a conversation. The CLI is a set of short text messages: less chat, lower bill.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 22.1 | Installing the Agent CLI | demo | 4 | `@mobilewright/cli`, and what it adds to your project. |
| 22.2 | `snapshot`, then act by reference | demo | 7 | `snapshot`, `tap e7`, `fill e9`, and why references change after each screen. |
| 22.3 | The CLI prints the test code | demo | 5 | Each action shows the Mobilewright line it ran. |
| 22.4 | Assertions from the command line | demo | 4 | `expect visible`, `expect text`, exit codes. |
| 22.5 | CLI or MCP: which and when | concept | 4 | Token cost, discovery, and what each is good at. |
| 22.6 | The write-tests skill | demo | 7 | Install it, read what it tells the agent to do, and watch it follow the steps. |
| 22.7 | An agent writes a first suite | demo | 8 | From an empty folder to three passing tests, three runs each. |
| 22.8 | What the skill refuses to do | concept | 3 | No coordinates, no hardcoded secrets, no clearing app data, no commits. |

**Example**

```bash
mobilewright-cli snapshot
mobilewright-cli fill e7 "demo@brewstop.app"
mobilewright-cli tap e9
mobilewright-cli expect visible --text "Hi Demo, what would you like?"
```

**Remember**
- The CLI uses fewer tokens than MCP for the same job.
- Take a new snapshot after every screen change.
- A good skill makes the agent prove its tests pass three times in a row.

**Quiz and exercise:** Four questions. Exercise: have an agent, through the CLI, write a test for the wrong-password error.

---

# Part 6: Claude Code as your test engineer

## Section 23: Teaching Claude Code your framework

**Goal:** Write the files that make an AI agent follow your framework's rules without being told every time.

**Analogy:** An employee handbook. A new hire who has read it does things your way from the first day.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 23.1 | Why an agent ignores your conventions | demo | 5 | The same request with and without instructions. The difference in the result. |
| 23.2 | `CLAUDE.md`: the project's handbook | demo | 7 | Commands, the seven-layer table, the rules, how to work, the skills table, and facts that are easy to get wrong. |
| 23.3 | `AGENTS.md`: the same handbook for other agents | demo | 4 | A short file that sends Codex and others to `CLAUDE.md`, so there is one source of truth. |
| 23.4 | Skills: repeatable procedures | concept | 5 | When an instruction becomes a skill, and how an agent decides to use one. |
| 23.5 | Reading a skill: `add-screen` | demo | 8 | `.claude/skills/add-screen/SKILL.md`: its description, its steps, and how it wires a new screen into the fixtures. |
| 23.6 | Reading a skill: `write-test` | demo | 7 | The procedure from scenario to a test that passes three times and passes `npm run check`. |
| 23.7 | Connecting Mobile MCP for the whole team | demo | 4 | The repo's `.mcp.json` gives everyone who opens the project the same `mobile-mcp` server. |
| 23.8 | Testing your instructions | demo | 5 | Give the agent a task, read what it did, tighten the wording. |

**Example**

```markdown
## Rules (the checker enforces these; do not work around it)

- Tests import only from `src/fixtures`.
- Tests never call `screen.getBy…`. A new element means a new getter in a screen object.
- Screens find elements with `this.id('<test id>')`. If an element has no test ID, stop
  and tell the user which element needs one. Do not fall back to text or coordinates.
- No `sleep`, `waitForTimeout` or `setTimeout`. Assertions wait by themselves.
- Every test has a tag: `@smoke` (runs on every pull request) or `@regression`.
```

The repo ships six skills: `explore-app`, `write-test`, `add-screen`, `review-test`, `map-framework` and `triage-failure`.

**Remember**
- Agents follow what is written down. Write it down once, in the repo.
- Instructions say what is always true. Skills say how to do one job.
- Keep the handbook short. Long files get ignored by people and agents alike.

**Quiz and exercise:** Five questions. Exercise: write a seventh skill, `add-deep-link`, that adds an entry to `src/utils/deeplinks.ts` and a test in `tests/navigation`, and have the agent use it.

## Section 24: Discovering scenarios with Claude Code

**Goal:** Use an agent to explore the app and produce a reviewed list of scenarios worth automating.

**Analogy:** A surveyor walks the land and draws the map before anyone starts building.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 24.1 | Scenarios before scripts | concept | 4 | Why deciding what to test is worth more than typing the test. |
| 24.2 | The `explore-app` skill | demo | 7 | It walks a feature on a running phone and writes scenarios, not test code. It also reports elements that need a test ID. |
| 24.3 | From exploration to scenarios | demo | 7 | Happy paths, error paths, edges and platform differences for one feature. |
| 24.4 | The scenario catalog | demo | 6 | `docs/scenarios/<feature>.md`: id, title, priority P1 to P3, type, preconditions, steps, expected result, and `automated-by`. |
| 24.5 | Reviewing the agent's scenarios | demo | 6 | What agents miss, what they invent, and how to check each one against the app. |
| 24.6 | Finding gaps: scenarios with no test | demo | 5 | List every P1 and P2 scenario whose `automated-by` says "not automated". |
| 24.7 | Reading the app's source for scenarios | demo | 5 | When you have the code, have the agent read it for rules the screen does not show. |

**Example**

```markdown
### CART-006 Clearing the cart empties it
- Priority: P2   Type: happy path
- Preconditions: signed in, an Espresso and a Butter Croissant in the cart
- Steps: tap "Clear cart", then choose "Clear" in the confirmation
- Expected: the message "Your cart is empty" is shown
- automated-by: not automated
```

**Remember**
- Decide what to test before writing any test.
- Every scenario has an id, a priority and an `automated-by` line.
- Check each scenario against the real app. Agents sometimes describe features that do not exist.

**Quiz and exercise:** Four questions. Exercise: have an agent write the scenario catalog for the Settings screen, then correct it by hand.

## Section 25: From scenario to automated test

**Goal:** Turn a catalog scenario into a reviewed, passing test inside the framework, with the agent doing the typing.

**Analogy:** An editor and a writer. The writer drafts fast. The editor decides what gets published.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 25.1 | The loop: scenario, draft, run, review | concept | 4 | The whole process on one page. |
| 25.2 | Automating one scenario | demo | 8 | The agent reads the scenario, reuses existing screens and flows, and writes the test. |
| 25.3 | When the framework is missing a piece | demo | 6 | The agent adds a getter to a screen object, or uses `/add-screen`, and does not put a locator in the test (rule T2). |
| 25.4 | Three green runs on both phones | demo | 5 | The agent runs its own test and fixes what fails. |
| 25.5 | Reviewing agent-written tests | demo | 8 | The `/review-test` skill plus your own reading: does it test the scenario, is the assertion strong, is anything duplicated. |
| 25.6 | When the test fails because the app is wrong | demo | 5 | The agent reports a probable bug and does not weaken the assertion. |
| 25.7 | Automating a batch | demo | 6 | Five scenarios in one session, and keeping each scenario's `automated-by` line up to date. |
| 25.8 | Keeping cost under control | concept | 4 | Small tasks, text over screenshots, the CLI for repetitive work. |

**Example**

```text
You:   /write-test Automate CART-006 from docs/scenarios/cart.md.
Agent: Reads the scenario → finds order.startWithCart and cartScreen.clearAnd already exist
       → adds the test to tests/cart/order.spec.ts with the @regression tag
       → runs it 3 times on ios and android → npm run check → updates automated-by
```

**Remember**
- One scenario per request gives better tests than "automate everything".
- A weak assertion is the most common fault in agent-written tests.
- If the app is wrong, the test should fail. Never bend the test to match a bug.

**Verify on device:** the full loop with Claude Code against both phones; the time and token cost for one scenario, to quote honestly in the lecture.

**Quiz and exercise:** Five questions. Exercise: have the agent automate two scenarios from your Settings catalog, and review them with the checklist.

---

# Part 7: New to a company

## Section 26: Understanding an unfamiliar framework with Claude Code

**Goal:** Go from "I have never seen this repo" to a clear picture of how it works, in an afternoon.

**Analogy:** Your first day in a new city. You do not walk every street. You get a map, find the main roads, and learn the rest as you need it.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 26.1 | Your first week: what you need to know | concept | 4 | How it is laid out, how to run it, what the rules are, where the gaps are. |
| 26.2 | The layer map | demo | 7 | `/map-framework` writes `docs/maps/layers.md`: a diagram of the folders and which may import which. |
| 26.3 | One test, end to end | demo | 7 | `docs/maps/one-test.md`: one test traced call by call, through fixture, flow and screen, to the tap on the phone. |
| 26.4 | The dependency map | demo | 5 | `docs/maps/dependencies.md`: what the framework needs to run: packages and versions, devices, environment variables, CI. |
| 26.5 | The coverage map | demo | 6 | `docs/maps/coverage.md`: feature, test file, number of tests, tags and platforms, then the gaps against `docs/scenarios`. |
| 26.6 | A glossary and the unwritten rules | demo | 5 | `docs/maps/glossary.md`: every term a newcomer will meet, and conventions the agent infers from the code. |
| 26.7 | Checking the maps | demo | 5 | Every claim in a map points to a file. Open three and confirm them. |
| 26.8 | Keeping the maps in the repo | concept | 3 | `docs/maps` as a living onboarding pack, next to `docs/ARCHITECTURE.md` and `docs/BEST-PRACTICES.md`. |

**Example**

```text
You:   /map-framework
Agent: writes docs/maps/layers.md, coverage.md, one-test.md, dependencies.md and glossary.md.
       Every statement in a map comes from a file it opened, and links to it.
```

**Remember**
- Ask for maps, not for a summary. A map shows what connects to what.
- Every statement in a map must point to a file you can open.
- Follow one test from top to bottom before reading anything else.

**Quiz and exercise:** Four questions. Exercise: run the mapping skill on an open-source test repo you have never seen and find one mistake in its map.

## Section 27: Your first test in someone else's framework

**Goal:** Add a test to an existing suite so that a reviewer cannot tell it was written by the newest person on the team.

**Analogy:** Cooking in someone else's kitchen. Find out where things are kept and put them back where you found them.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 27.1 | Read three tests before writing one | demo | 5 | Have the agent summarise the conventions from existing tests. |
| 27.2 | Reuse first | demo | 6 | Find the fixture, flow or helper that already does what you need. |
| 27.3 | Write the test in the house style | demo | 7 | Naming, tags, structure and assertions that match the neighbours. |
| 27.4 | Run what CI runs, before you push | demo | 4 | `npm run check`, then `npm run test:smoke`, then `/review-test` on your own diff. |
| 27.5 | A pull request reviewers approve | demo | 5 | Small, one purpose, with the scenario and the evidence. |
| 27.6 | When you think the framework is wrong | concept | 4 | Ask first, propose separately, and never refactor inside a test pull request. |

**Example**

```text
You:   I need to add a test for renaming the display name. Before writing anything,
       list the fixtures, flows and screen methods I should reuse, with file links.
```

**Remember**
- Read before you write.
- Reuse before you add.
- Match the house style, even where you would have done it differently.

**Quiz and exercise:** Four questions. Exercise: add one test to the course framework following only what `CLAUDE.md` and three existing tests tell you.

## Section 28: CI guardrails for humans and agents

**Goal:** Put the framework's rules into the pipeline, so a pull request that breaks them cannot be merged.

**Analogy:** A turnstile at a station. It does not matter who you are. No ticket, no entry.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 28.1 | What CI should refuse | concept | 4 | Type errors, rule breaks, `test.only`, flaky new tests, failing smoke tests. |
| 28.2 | The `rules` job | demo | 6 | The first job in `pr.yml` runs `npm run check` on every pull request, before any phone starts. |
| 28.3 | The smoke jobs as a gate | demo | 6 | `android-smoke` and `ios-smoke` run every `@smoke` test, with `forbidOnly` on and one retry so flaky shows up as flaky. |
| 28.4 | Required checks and branch protection | demo | 4 | Making the checks compulsory in GitHub. |
| 28.5 | Rules for agent-written pull requests | concept | 5 | Same gates as humans, plus a human approval. |
| 28.6 | When a guardrail is wrong | concept | 3 | How to change a rule in the open, not work around it. |

**Example**

```yaml
jobs:
  rules:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: ./.github/actions/setup
      - run: npm run check
```

**Remember**
- A rule that CI does not enforce will be broken by Friday.
- The same gates apply to people and to agents.
- Fast checks run first, so most mistakes are caught in two minutes.

**Quiz and exercise:** Three questions. Exercise: open a pull request that breaks rule T8 (a test with no tag) and watch the `rules` job refuse it.

**Possible addition:** a job that runs changed test files several times with `--repeat-each` is not in `pr.yml` yet. If it is added, lecture 28.3 gains a second half.

---

# Part 8: Scale

## Section 29: CI/CD with GitHub Actions

**Goal:** Run the suite automatically: fast checks on every pull request, the full suite every night.

**Analogy:** A factory line with inspection points. A quick check at every station, and a full inspection before anything ships.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 29.1 | What to run, and when | concept | 5 | Pull request, merge to main, nightly: which tests on which devices. |
| 29.2 | Your first workflow | demo | 7 | Checkout, the shared setup action (Node, Java, `npm ci`), run, upload the report. |
| 29.3 | Where the app comes from | demo | 6 | This repo commits the built apps in `apps/`. In a company, build once in its own job and pass the file to the test jobs. |
| 29.4 | Android smoke tests on a Linux runner | demo | 8 | The `android-smoke` job in `pr.yml`: an emulator from `reactivecircus/android-emulator-runner`, then `@smoke`. |
| 29.5 | iOS smoke tests on a macOS runner | demo | 7 | The `ios-smoke` job in `pr.yml`: boot a simulator on `macos-latest`, then `@smoke`. |
| 29.6 | Reports as artifacts | demo | 4 | Download and open with `show-report`. |
| 29.7 | Nightly regression | demo | 5 | `nightly.yml`: a schedule, the whole suite on both platforms, and who gets told when it fails. |
| 29.8 | Docker for Android | demo | 6 | The official image, and why there is no iOS simulator in it. Not used by this repo's workflows. |
| 29.9 | Sharding | demo | 6 | The `android-regression` job splits the suite over three machines with `--shard`, and when cloud workers are the better choice. |
| 29.10 | Merging reports | demo | 5 | `MW_BLOB=1` switches the config to the blob reporter, and the `merge-reports` job joins the shards into one HTML report. |
| 29.11 | Secrets, forks and cost | concept | 4 | Why fork pull requests get no secrets, timeouts, and what CI minutes cost. |

**Example**

```yaml
# nightly.yml, the android-regression job (one of three shards)
- uses: reactivecircus/android-emulator-runner@v2
  with:
    script: npx mobilewright test tests --project=android --shard=${{ matrix.shard }}/3

# the merge-reports job
- run: npx mobilewright merge-reports --reporter html ./all-blob-reports
```

**Remember**
- iOS simulators need a macOS runner. Android emulators can run on Linux.
- Build the app once, in its own job.
- Passing `--reporter` on the command line replaces the reporters in your config, so the workflows set reporters through the config.
- Smoke on every pull request. Everything every night.

**Verify on device:** starting emulators and simulators in CI is not in the Mobilewright docs. Both jobs must be proven in a real GitHub Actions run before recording, including which runner types support emulator acceleration.

**Quiz and exercise:** Six questions. Exercise: add a workflow to your fork that runs the Android smoke tests on every push.

## Section 30: Cloud providers

**Goal:** Run the same suite on phones in the cloud by changing one setting, and choose a provider with open eyes.

**Analogy:** Changing the SIM card, not the phone. Your tests stay the same. Only the network changes.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 30.1 | Why cloud devices | concept | 4 | Real hardware, many models, no Mac needed, and many phones at once. |
| 30.2 | `MW_TARGET`: the only thing that changes | demo | 6 | `resolveTarget()` in `src/config/targets.ts` picks the driver, projects, timeouts and workers. Credentials come from `.env`. |
| 30.3 | Real iPhones need a signed app | concept | 4 | Why the course cannot ship an `.ipa`, what `IOS_IPA` is for, and what runs without it. |
| 30.4 | TestingBot | demo | 8 | Emulators, simulators and real devices. The main walkthrough, and the one that runs the iOS half with no signed app. |
| 30.5 | Mobile Next Cloud | demo | 5 | The driver that ships with Mobilewright, real devices, and automatic report upload. |
| 30.6 | Sauce Labs (watch only) | demo | 5 | Needs an Enterprise plan for this, so most students cannot follow along. |
| 30.7 | BrowserStack and TestMu AI: not installable today | demo | 6 | Reading a peer-dependency error, what it means, and how to check when the drivers catch up. |
| 30.8 | The cloud workflow | demo | 6 | `cloud.yml`: one job per provider from a matrix, skipped when its secret is missing, running `@smoke` by default. |
| 30.9 | Timeouts, parallel runs and test data on cloud | demo | 6 | 30-second limits on cloud only, `MW_WORKERS`, and one account per test. |
| 30.10 | Testing an app that talks to your laptop: tunnels | demo | 5 | When the phone must reach a server on your machine. |
| 30.11 | Choosing a provider | concept | 5 | What to compare: devices, plan, features, price, driver support, and what your company already pays for. |

**Example**

```bash
# .env holds TESTINGBOT_KEY and TESTINGBOT_SECRET
MW_TARGET=testingbot npm run test:smoke
```

```ts
// src/config/targets.ts
case 'testingbot': {
  const { TestingBotDriver } = load<typeof import('@testingbot/mobilewright-driver')>('@testingbot/mobilewright-driver');
  return {
    ...cloud,
    driver: new TestingBotDriver({ apps: { android: env.apps.android, 'ios-simulator': env.apps.iosSimulator }, build: env.buildName }),
    projects: [
      { name: 'android', use: { platform: 'android', deviceType: 'emulator' } },
      { name: 'ios', use: { platform: 'ios', deviceType: 'simulator' } },
    ],
  };
}
```

**Which provider runs what, with this repo**

| `MW_TARGET` | Android | iOS | Notes |
| --- | --- | --- | --- |
| `local` | Emulator | Simulator (Mac only) | The default. |
| `testingbot` | Emulator | Simulator, using `apps/BrewStop-sim.zip` | No signed app needed. Real iPhones if `IOS_IPA` is set. |
| `mobilenext` | Real device | Real device, only if `IOS_IPA` is set | |
| `saucelabs` | Real device | Real device, only if `IOS_IPA` is set | Enterprise plan. |
| `browserstack` | Real device | Real device with `IOS_IPA` and `BROWSERSTACK_PLATFORM=ios` | Driver not installable today (see below). One app per run. |
| `testmu` | Real device | Real device with `TESTMU_IOS_APP` | Driver not installable today (see below). Apps are uploaded first. |

**Checked on 2026-12-09**

- `@browserstack/mobilewright` 0.1.1 and `@testmuai/mobilewright` 0.1.0 declare peer support only for Mobilewright below 0.1.0. npm refuses to install them next to Mobilewright 1.0.1, so they are not dependencies of this repo. The code for both targets is in `targets.ts` and reports a clear error if the package is missing.
- `@testingbot/mobilewright-driver` 0.8.0 and `@saucelabs/mobilewright-driver` 0.1.1 install cleanly next to Mobilewright 1.0.1.
- Real iPhones in a cloud need a signed `.ipa`. The course cannot ship one, because signing needs an Apple developer account. So real-device clouds run the Android app unless the student supplies `IOS_IPA`. TestingBot's simulators can run the iOS simulator build that is in `apps/`.

**Remember**
- The tests do not change. `MW_TARGET` does.
- Cloud phones are slower to answer. Raise timeouts for cloud only.
- Credentials come from environment variables, never from the repo.
- A driver package must support your Mobilewright version. Check its peer dependency before you plan around it.

**Verify on device:** every provider walkthrough needs a real account and a real run; current trial terms and prices; geolocation and WebView support on each provider; whether BrowserStack and TestMu have released drivers for Mobilewright 1.x by recording day (re-check the two packages, then move lecture 30.7 to a full walkthrough if they have).

**Quiz and exercise:** Five questions. Exercise: run the smoke tests on TestingBot's trial with `MW_TARGET=testingbot` and find your session's video in its dashboard.

## Section 31: Reporting and observability

**Goal:** Put results where the team will see them, and track the health of the suite over time.

**Analogy:** A car dashboard. The engine has a thousand measurements. You need the six that tell you whether to pull over.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 31.1 | The built-in reporters | demo | 5 | The config writes `list`, `html` and `junit` (`test-results/junit.xml`) on every run, and `blob` for sharded jobs. |
| 31.2 | Allure: setup | demo | 7 | `ALLURE=1` adds the `allure-playwright` reporter, and `npm run allure` builds and opens the report. Needs Java. |
| 31.3 | Allure: steps, features and severity | demo | 6 | Making the report read like the product, not like the code. |
| 31.4 | Allure history in CI | demo | 6 | Keeping trends between runs, and publishing the report. |
| 31.5 | Datadog | demo | 7 | The `datadog` job in `pr.yml` uploads the JUnit files tagged by platform when `DD_API_KEY` is set. Slow and flaky tests over time. |
| 31.6 | Checkly | demo | 5 | Sending sessions to Checkly with its reporter. Shown as an add-on: it is not wired into this repo. |
| 31.7 | What to measure | concept | 5 | Pass rate, flaky rate, run time and time to fix, and the numbers that mislead. |

**Example**

```ts
// mobilewright.config.ts
const reporters = env.reporting.blob
  ? [['blob']] // sharded CI jobs: reports are merged in a later job
  : [['list'], ['html', { open: 'never' }], ['junit', { outputFile: 'test-results/junit.xml' }]];
if (env.reporting.allure) {
  reporters.push(['allure-playwright', { resultsDir: 'allure-results' }]);
}
```

**Remember**
- One run can write several reports.
- Datadog stores results, not screenshots. Those stay in the HTML report.
- Watch the flaky rate. It is the first sign of a suite people will stop trusting.

**Verify on device:** each integration needs a real account and a real run before recording.

**Quiz and exercise:** Four questions. Exercise: run the suite with `ALLURE=1`, open the report with `npm run allure`, and mark one test with a feature and a severity.

## Section 32: AI failure triage in CI

**Goal:** When a pull request's tests fail, have an agent read the evidence and post a first diagnosis on the pull request before anyone opens a laptop.

**Analogy:** A triage nurse. She does not operate. She looks at each patient first and decides who needs the doctor now.

**This section is the course's own build.** It is not an official Mobilewright feature. The Mobilewright docs keep agents out of the CI loop because an agent session costs tokens on every run. Here the agent runs only when a run fails.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 32.1 | What triage is, and what it is not | concept | 4 | A first diagnosis for a human. It does not fix or merge anything. |
| 32.2 | The evidence an agent needs | demo | 6 | The JUnit file, the error, the view tree, the screenshot, and the pull request's diff. |
| 32.3 | The `triage-failure` skill | demo | 7 | Sort each failure: app bug, test bug, flaky test or environment problem. Say why, with evidence. Works locally too. |
| 32.4 | Running Claude Code in GitHub Actions | demo | 8 | `ai-triage.yml` starts only when the Pull request workflow fails, downloads its reports, and posts one comment. |
| 32.5 | Reading a diagnosis | demo | 5 | Three real failures, what the agent said, and where it was wrong. |
| 32.6 | Cost, limits and safety | concept | 5 | A 15-minute limit, read and comment tools only, no code changes, the `ANTHROPIC_API_KEY` secret, and a human decides. |

**Example**

```markdown
### tests/cart/order.spec.ts › a customer orders a drink from the menu — android
Verdict: probable app bug (confidence: medium)
Evidence: cart-total showed $4.50, expected $5.00. The view tree shows a Medium Latte;
the test chose Large. This pull request changes the size buttons in the app.
Suggested next step: confirm with the app team before touching the test.
```

**Remember**
- The agent runs only when something failed, and it can read and comment but not change code.
- Triage sorts and explains. A person decides.
- A diagnosis must show its evidence, or it is a guess.

**Verify on device:** the whole workflow must be built and proven end to end before recording, including real token cost per failed run.

**Quiz and exercise:** Four questions. Exercise: break a test on purpose in your fork and read the diagnosis.

---

# Part 9: Capstone

## Section 33: Capstone, interview questions and what is next

**Goal:** Put everything together in one project you can show, and leave ready to talk about it in an interview.

**Analogy:** A driving test. Everything you practised separately, in one continuous drive.

| # | Lecture | Type | Min | What is taught |
| --- | --- | --- | --- | --- |
| 33.1 | The brief | concept | 4 | A new feature in Brew Stop arrives. Catalog it, automate it, ship it through CI. |
| 33.2 | Walkthrough part 1: scenarios and framework changes | demo | 8 | From exploration to catalog to screen objects. |
| 33.3 | Walkthrough part 2: tests on both phones | demo | 8 | Agent drafts, you review, three green runs. |
| 33.4 | Walkthrough part 3: CI, cloud and reports | demo | 8 | Pull request checks, a nightly cloud run, an Allure report, one triaged failure. |
| 33.5 | Putting it on your CV and GitHub | concept | 4 | What to show and how to describe it truthfully. |
| 33.6 | Interview questions: fundamentals | concept | 7 | Locators, waiting, flakiness, platform differences. |
| 33.7 | Interview questions: framework and AI | concept | 7 | Architecture choices, CI design, and how you work with agents. |
| 33.8 | What is on Mobilewright's roadmap | concept | 4 | What is planned and not shipped. This course adds a lecture when each one arrives. |
| 33.9 | Keeping your skills current | concept | 3 | The changelog, the course updates, and where to ask questions. |

**Example**

```bash
npm run check
npx mobilewright test --grep @smoke
npx mobilewright show-report
```

**Remember**
- You can explain every layer of a framework you built yourself.
- "The agent wrote it and I reviewed it" is a skill worth describing.
- Features on a roadmap are not features. Check the changelog.

**Quiz and exercise:** The capstone project is the exercise. A final 20-question quiz covers the whole course.
