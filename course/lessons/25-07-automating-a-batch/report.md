# ORD-008, 010, 011, 012, 013: automating a batch

## Result

All five scenarios are automated, one at a time, in
`tests/cart/order.spec.ts`. Every test passed 3 runs in a row
on each phone. Runs were on the Android emulator (Pixel 8,
API 36) and the iPhone simulator (iPhone 18 Pro), 2026-12-10.

```text
Scenario  Test name                              Android  iPhone
ORD-008   keeping items when asked to clear      3 of 3   3 of 3
          leaves the cart unchanged
ORD-010   adding the same drink and size twice   3 of 3   3 of 3
          raises the quantity
ORD-011   an empty cart says so and offers no    3 of 3   3 of 3
          order button
ORD-012   "Done" after an order returns to an    3 of 3*  3 of 3
          empty cart
ORD-013   signing out empties the cart           3 of 3   3 of 3
```

\* ORD-012's first batch on Android passed 2 of 3. The failed
run timed out waiting for the "Place order?" dialog, in
`placeOrderAnd`, a setup step before the behaviour under
test. The next batch passed 3 of 3. It did not fail again in
33 more Android runs of tests that place an order (17 of
them ORD-012). Cause unknown; it is written in the
scenario's status.

ORD-010 first passed 3 of 3 with a fixture line over 68
characters. The line was wrapped and the test passed 3 of 3
again on each phone. The table shows the second batch.

## Notes on each test

- **ORD-008:** taps "Clear cart", then "Keep items". Checks
  the total ($3.00) and that the quantity is still 1.
- **ORD-010:** opens Espresso and taps "Add to cart" twice.
  It waits for the tab to read "Cart (2)" before leaving the
  item screen, so the second add is not lost
  (docs/VERIFIED.md, issue 4). Then checks quantity 2, the
  line total and the cart total ($6.00).
- **ORD-011:** opens the cart by deep link with nothing in
  it. Checks the empty message and that "Place order" is
  hidden.
- **ORD-012:** places an order, taps "Done". Checks the
  empty message and that the tab reads "Cart".
- **ORD-013:** signs out from Settings, signs in again with
  the deep link (not the form), opens the cart. The sign-in
  link does not change the cart (`demo-app/App.tsx`), so it
  cannot hide a cart that survived sign-out.

## Files changed

- `tests/cart/order.spec.ts`: five new `@regression` tests,
  each marked with its scenario id in a comment.
- `docs/scenarios/ordering.md`: for each scenario, its row
  in the table at the top, Automated by, and Status.
- `course/lessons/25-07-automating-a-batch/report.md`: this
  report.

No screen object, flow or data changed. Every element used
already had a getter with a test ID.

## Checks

- `npm run check`: types pass; framework rules pass
  (29 files). The lesson check reports `missing script.md`
  for 25-05 and 25-06. This folder, which holds only this
  report, has no `script.md` either.
- The whole of `tests/cart/order.spec.ts` once on both
  phones: 26 passed, 2 failed. The failures are ORD-015 on
  each phone, the known app bug (order number always 1042).
- Every line I added to the spec and to this report is 68
  characters or fewer. The scenario file's table rows and
  field rows are longer: a Markdown table row cannot wrap,
  and every row in that file was already over 68.

## Not done

- No commit. Changes are in the working tree.
