# Best practices

Each rule has a bad and a good example from this codebase. The review checklist at the end is the short version.

## 1. Find elements by test ID

Order of preference: **test ID, then role, then label, then text. Never coordinates.**

```ts
// Bad: breaks when the text is translated, and on any other screen size
await screen.getByText('Sign in').tap();
await screen.tap(180, 640);

// Good: in a screen object
get submit() { return this.id('login-submit'); }
```

Test IDs survive copy changes, translation and redesigns. Coordinates survive nothing.

## 2. Never sleep

Actions wait for the element to be visible, enabled and still. Assertions retry until they pass or time out.

```ts
// Bad: too slow on a fast phone, too short on a slow one
await loginScreen.submit.tap();
await new Promise((r) => setTimeout(r, 2000));

// Good: waits exactly as long as the app needs
await loginScreen.submit.tap();
await expect(menuScreen.title).toBeVisible();
```

Use the assertion that matches what you mean. `isVisible()` and friends read the state right now and do not wait.

## 3. Assertions belong in tests

Screen objects find and act. Flows set up. Tests decide what is correct.

```ts
// Bad: a hidden check inside a screen object
async signIn(user: User) {
  await this.submit.tap();
  await expect(this.error).toBeHidden();
}

// Good: the screen acts, the test asserts
await loginScreen.signIn(users.locked);
await expect(loginScreen.error).toHaveText('This account is locked');
```

The one exception is `expectLoaded()`, which waits for a screen to be ready.

## 4. One behaviour per test

```ts
// Bad: when it fails, which behaviour broke?
test('cart works', async ({ order, cartScreen }) => { /* add, change quantity, clear, order */ });

// Good
test('changing the quantity changes the total', ...);
test('taking the last one out removes the line', ...);
test('cancelling the confirmation keeps the cart', ...);
```

Several `expect` lines are fine when they check one behaviour.

## 5. Tests are independent

Each test sets up its own state and runs alone, in any order.

```ts
// Bad: relies on an earlier test having added an espresso
test('total is shown', async ({ cartScreen }) => { ... });

// Good: starts in the state it needs
test('changing the quantity changes the total', async ({ order, cartScreen }) => {
  await order.startWithCart([menu.espresso, menu.butterCroissant]);
  ...
});
```

Start in a state with a deep link (`auth.startSignedIn()`, `order.startWithCart()`), not by tapping through the app.

## 6. Test data by role, not by literal

```ts
// Bad
await loginScreen.email.fill('locked@brewstop.app');
await expect(cartScreen.total).toHaveText('$5.00');

// Good
await loginScreen.signIn(users.locked);
await expect(cartScreen.total).toHaveText(money(menu.espresso.price + menu.butterCroissant.price));
```

When a price changes, you edit `src/data/menu.ts` once.

## 7. Secrets come from the environment and are masked

```ts
// Bad: a password in the repository, and shown in the report
await loginScreen.password.fill('S3cret!');

// Good: value from env (via users), hidden in step titles
await this.password.fill(user.password, { mask: true });
```

- Real values go in `.env` locally and in CI secrets. `.env` is in `.gitignore`.
- Only `src/config/env.ts` reads `process.env`.
- `mask` hides the text in step titles only. A screenshot still shows whatever the field shows, so use dedicated test accounts.

## 8. Tag every test

```ts
test('a customer signs in and sees the menu', { tag: ['@smoke'] }, async (...) => { ... });
test('a locked account cannot sign in', { tag: ['@regression'] }, async (...) => { ... });
```

| Tag | Meaning | Runs |
| --- | --- | --- |
| `@smoke` | If this fails, the app is broken for everyone. Keep to about ten tests. | Every pull request |
| `@regression` | Everything else | Nightly |

Run one group with `npx mobilewright test --grep @smoke`.

## 9. Name tests as behaviour

```ts
// Bad
test('login test 2', ...);
test('verify error', ...);

// Good: reads as a sentence about the app
test('a wrong password shows an error and stays on the form', ...);
```

A failed test name should tell a product manager what is broken.

## 10. Dialogs: start waiting before the tap

A dialog can appear and be missed if you start listening after the tap.

```ts
// Bad: the dialog may already be up before we listen
await cartScreen.placeOrder.tap();
const dialog = await screen.waitForEvent('dialog');

// Good: answerDialog waits first, then triggers
const dialog = await cartScreen.placeOrderAnd('accept');
expect(dialog.title).toBe('Place order?');
```

For permission prompts that may appear at any time, use `answerPermissionPrompts(screen, 'accept')`. Dialog detection for this app is not yet verified on a device.

## 11. Geolocation: set before, clear after

```ts
test.afterEach(async ({ device }) => {
  await device.setGeolocation(null);
});

test('a customer in tokyo is sent to Brew Stop Shibuya', async ({ device, screen, storesScreen }) => {
  await device.setGeolocation({ latitude: places.tokyo.latitude, longitude: places.tokyo.longitude });
  const stop = answerPermissionPrompts(screen, 'accept');
  await device.openUrl(links.stores);
  ...
});
```

- Set the location before opening the screen that reads it.
- Setting a location does not grant permission. Answer the prompt too.
- Clear it afterwards, or the next test inherits it.
- Support on cloud devices depends on the provider and is not yet verified.

## 12. WebViews: web selectors inside, native locators outside

```ts
// Inside the page: a Playwright-style page and webExpect
const page = await helpScreen.page();
await webExpect(page.locator('#thanks')).toHaveText('Thanks, Asha! We got your feedback.');

// Outside the page: native locators and expect
await expect(helpScreen.receivedMessage).toHaveText('Feedback received from Asha about app');
```

- Keep `getByWebView` inside the screen object (`HelpScreen.page()`).
- The app must allow WebView inspection. Brew Stop sets `webviewDebuggingEnabled`. Whether that is enough in a release build is not yet verified on a device.

## 13. Flaky tests are bugs

- Retries are on in CI only (`retries: env.ci ? 1 : 0`). Locally you see the first failure.
- A test that passes on retry is reported as flaky. Fix it; do not raise the retry count.
- Prove a fix by running the test many times:

  ```bash
  npx mobilewright test tests/cart/order.spec.ts --repeat-each=20 --retries=0
  ```

- Never "fix" a flaky test by adding a sleep or a longer timeout without knowing the cause.
- If the app is wrong, report a bug. Do not change the assertion to match it.

## 14. No test ID? Ask for one

When an element has no test ID and no stable role or label:

```ts
// Bad: brittle, and wrong the day a second button appears
get save() { return this.screen.getByRole('button').nth(3); }
```

Do not write it. Ask the developers for a test ID. A request template is in [ADOPTING.md](ADOPTING.md#asking-developers-for-test-ids-and-deep-links). Adding `testID="settings-save"` is a one-line change for them.

## 15. Keep platform differences out of tests

```ts
// Bad: in a test
if (os === 'android') await screen.goBack(); else await itemScreen.back.tap();

// Good: in the screen object, once
await itemScreen.goBack();
```

## Review checklist

Use this on every pull request, whether a person or an agent wrote the test.

- [ ] The test imports `test` and `expect` from `src/fixtures`, not from `@mobilewright/test`.
- [ ] No locator calls (`getByTestId`, `getByText`, …) in the test file, except a deliberate label or text assertion.
- [ ] No coordinates, no `sleep`, no `setTimeout`.
- [ ] Every new locator is a test-ID getter on a screen object.
- [ ] No assertions in screens or flows, except `expectLoaded()`.
- [ ] Test data comes from `src/data`; no literal emails, passwords or prices.
- [ ] Secrets are filled with `{ mask: true }` and nothing secret is committed.
- [ ] The test has `@smoke` or `@regression`.
- [ ] The name is a sentence about app behaviour.
- [ ] The test sets up its own state and passes when run alone.
- [ ] It passed three runs in a row on both platforms.
- [ ] No `test.only`.
- [ ] `npm run check` passes.
