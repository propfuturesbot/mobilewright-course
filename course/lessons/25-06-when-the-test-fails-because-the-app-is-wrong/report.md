# ORD-015: each order gets its own number

## Result

The test is written and fails on both phones. The test is
right; the app is wrong. This is a probable app bug, so the
assertion was not changed.

| Phone | Runs | Result |
| --- | --- | --- |
| Android emulator (Pixel 8 API 36) | 3 | 3 failed |
| iPhone simulator (iPhone 18 Pro) | 3 | 3 failed |

Every run failed at the same step, the last assertion. All
steps before it worked: both orders were placed and both
confirmation screens appeared.

## Probable bug

- **Step:** place an order (Espresso), tap "Done", put a
  Latte in the cart, place a second order.
- **Expected:** the second order's number differs from the
  first.
- **Actual:** both confirmations read
  "Order #1042 is being prepared".
- **Cause, from the app source:**
  `demo-app/src/screens/CartScreen.tsx` calls
  `setOrderNumber(1042)` on every order, so every order gets
  number 1042.
- **Priority:** P2 (from the scenario catalog).

Test output, the same on both phones:

```text
ExpectError: Expected element NOT to have text
"Order #1042 is being prepared", but got
"Order #1042 is being prepared"
```

## Files changed

- `tests/cart/order.spec.ts`: new test
  "each order gets its own number" (`@regression`, ORD-015).
- `src/screens/cart.screen.ts`: new `done()` method. It taps
  "Done" on the confirmation and waits for the cart.
- `docs/scenarios/ordering.md`: ORD-015 marked automated,
  with the failure and the probable bug in its status.

## How the test works

1. Starts with an Espresso in the cart, by deep link.
2. Places the order and reads the order number text.
3. Taps "Done", then starts with a Latte, by deep link.
4. Places the second order.
5. Checks the text matches "Order #<digits> is being
   prepared" and is not the first order's text.

## Checks

- `npm run check`: types pass; framework rules pass
  (29 files). The lesson check reports problems that are
  not from this test: `25-05-reviewing-agent-written-tests`
  has no `script.md`, and this lesson folder, which holds
  only this report, has none either.
- Every line I added to code and to this report is 68
  characters or fewer. The two ORD-015 rows I changed in
  `docs/scenarios/ordering.md` are longer: a Markdown table
  row cannot wrap, and every row in that file is already
  longer than 68. Lines that were already in the spec and
  screen file before this change are not shortened.

## Not done

- No commit. Changes are in the working tree.
- The app was not fixed. When it is, run the test again:
  `npx mobilewright test tests/cart/order.spec.ts`
  `-g "own number" --repeat-each=3`
