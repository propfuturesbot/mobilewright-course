---
name: write-test
description: Write or extend an automated test inside this Mobilewright framework, following its layers and rules. Use when asked to automate a scenario, add a test, or cover a feature.
---

# Write a test in this framework

## 1. Know the scenario

You need: the starting state, the steps, and the expected result. If the request is
vague ("test the cart"), run `/explore-app` first or ask which scenario.
Check `docs/scenarios/` for a written scenario and use its id in the test's `describe`
or in a comment.

## 2. Read before writing

- `CLAUDE.md` for the rules.
- Two existing specs in the same feature folder, to match their style.
- The screen objects and flows you will use. Reuse before adding.

## 3. Decide what is missing, lowest layer first

| Need | Where it goes |
|---|---|
| An element not yet in a screen object | a getter in `src/screens/<screen>.screen.ts` |
| A single action on one screen | a method in that screen object |
| A task across screens that several tests will need | a method in `src/flows/` |
| A new account, item or place | `src/data/` |
| A new deep link | `src/utils/deeplinks.ts` |
| A whole new screen | use `/add-screen` |

Find test IDs by reading the screen (`mobile_list_elements_on_screen` or
`mobilewright-cli snapshot`) or the app source in `demo-app/src`. If the element has no
test ID, stop and tell the user. Do not use text, coordinates or MCP `ref` values.

## 4. Write the test

```ts
import { test, expect, menu, priceOf } from '../../src/fixtures';

test.describe('Ordering', () => {
  test('changing the quantity changes the total', { tag: ['@regression'] }, async ({ order, cartScreen }) => {
    await order.startWithCart([menu.espresso]);        // arrange: a deep link, not taps

    await cartScreen.increase(menu.espresso);           // act: one behaviour

    await expect(cartScreen.total).toHaveText(priceOf(menu.espresso, 'Small', 2)); // assert
  });
});
```

- The name says the behaviour, in the customer's words. Not "test cart 2".
- Arrange with flows and deep links. Use the sign-in form only when the test is about sign-in.
- One behaviour per test. Several assertions about that one behaviour are fine.
- Tag it: `@smoke` only if the app is unusable without it (keep the smoke set under 10); otherwise `@regression`.
- Assertions wait by themselves. Never add a pause.
- If iOS and Android differ, put the difference in the screen object (`this.os`), not in the test.

## 5. Prove it

```bash
npm run check
npx mobilewright test <file> --project=android
npx mobilewright test <file> --project=ios
```

Run the new test 3 times in a row on each phone that is available
(`--repeat-each=3`). All runs must pass. If only one platform's phone is running,
say so in your report; do not claim the other platform.

If it fails because the app is wrong, do not change the assertion. Report the bug.

## 6. Finish

- Update `automated-by` in the scenario file.
- Report: files changed, which phones it passed on and how many times, anything not verified.
- Do not commit.
