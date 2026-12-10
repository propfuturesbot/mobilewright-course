# Contributing

How to change this framework without breaking its conventions. The same steps apply whether you write the change or a coding agent does.

Read first: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/BEST-PRACTICES.md](docs/BEST-PRACTICES.md).

## The steps

1. **Branch** from `main`. One feature or fix per branch.

   ```bash
   git checkout -b test/cart-clear
   ```

2. **Write** the change in the right layer (see below).
3. **Check** types and framework rules:

   ```bash
   npm run check
   ```

4. **Run the test three times** on both platforms. Three passes in a row, not two out of three.

   ```bash
   npx mobilewright test tests/cart/order.spec.ts --repeat-each=3
   ```

5. **Update the scenario catalog** in `docs/scenarios/` if you automated or changed a scenario.
6. **Open a pull request** and go through the checklist.

## Pull request checklist

- [ ] `npm run check` passes.
- [ ] New and changed tests passed three runs in a row on iOS and Android.
- [ ] Tests import from `src/fixtures`.
- [ ] No locator calls, coordinates or sleeps in test files.
- [ ] New locators are test-ID getters on a screen object.
- [ ] No assertions in screens or flows, except `expectLoaded()`.
- [ ] Test data is in `src/data`; no secrets in the diff.
- [ ] Every new test has `@smoke` or `@regression` and a name that is a sentence.
- [ ] No `test.only`. No existing test was renamed or moved without a reason given.
- [ ] `docs/scenarios/` is updated.
- [ ] The description says what was tested, on which devices, and anything not verified.

## How to add things

### A locator

Add a getter to the screen object. Name it for what the user sees.

```ts
// src/screens/cart.screen.ts
get clear() { return this.id('cart-clear'); }
```

If the element has no test ID, ask the developers for one. See [docs/ADOPTING.md](docs/ADOPTING.md#asking-developers-for-test-ids-and-deep-links).

### A screen

1. Create `src/screens/<name>.screen.ts`:

   ```ts
   import { BaseScreen } from './base.screen';

   export class ReceiptScreen extends BaseScreen {
     protected readonly loadedMarker = 'receipt-title';

     get total() { return this.id('receipt-total'); }
     get share() { return this.id('receipt-share'); }

     async shareReceipt(): Promise<void> {
       await this.share.tap();
     }
   }
   ```

2. Register it in `src/fixtures/index.ts`: add `receiptScreen: ReceiptScreen` to the `Fixtures` type, and

   ```ts
   receiptScreen: async ({ screen, os }, use) => use(new ReceiptScreen(screen, os)),
   ```

3. Follow the four rules at the top of `src/screens/base.screen.ts`.

### A flow

Add a flow method only when a task crosses screens **and** more than one test needs it.

```ts
// src/flows/order.flow.ts
async placeOrder(): Promise<void> {
  await test.step('Place the order', async () => {
    await this.openCart();
    await this.cart.placeOrderAnd('accept');
  });
}
```

- Wrap it in `test.step` so the report names the task.
- It sets up state. It does not assert, apart from `expectLoaded()`.
- A new flow class is registered in `src/fixtures/index.ts`, like a screen.

### A test

1. Put it in `tests/<feature>/`. Create the folder if the feature is new.
2. Start from the nearest existing test.

   ```ts
   import { test, expect, menu } from '../../src/fixtures';

   test.describe('Ordering', () => {
     test('clearing the cart empties it after confirmation', { tag: ['@regression'] }, async ({ order, cartScreen }) => {
       await order.startWithCart([menu.espresso, menu.butterCroissant]);

       const dialog = await cartScreen.clearAnd('accept');

       expect(dialog.title).toBe('Clear cart?');
       await expect(cartScreen.emptyMessage).toHaveText('Your cart is empty');
     });
   });
   ```

3. Arrange, act, assert, with a blank line between them.
4. Start in the state you need with a deep link. Do not tap through sign-in unless the test is about signing in.

### Test data

- A known product, price or place: `src/data`.
- A test account: the values in `src/config/env.ts`, the role in `src/data/users.ts`, and the variable names in `.env.example`.

### An environment variable

1. Read it in `src/config/env.ts`. Nowhere else.
2. Add it to `.env.example` with a comment.
3. If CI needs it, add the secret and pass it in the workflow.

### A cloud provider

1. Add its name to the `Target` type and `TARGETS` list in `src/config/env.ts`.
2. Add a `case` in `resolveTarget()` in `src/config/targets.ts`. Use `need()` for its credentials and `load()` for its package, so it is loaded only when chosen.
3. Return its driver and projects. Use `realDeviceProjects()` if it offers real devices only.
4. Add its variables to `.env.example` and document it in `docs/CLOUD.md`.
5. Run the smoke tests against it and record the result in the pull request.

No test, screen or flow should change when a provider is added. If one has to, the difference belongs in `targets.ts`.

## What not to do

- Do not import from `@mobilewright/test` in a test file. Use `src/fixtures`.
- Do not read `process.env` outside `src/config/env.ts`.
- Do not import upwards: nothing in `src/` imports from `tests/`, and screens do not import flows.
- Do not raise a timeout or add a retry to make a test pass.
- Do not change an assertion to match a bug. Report the bug.
- Do not commit `.env`, app credentials or provider keys.
