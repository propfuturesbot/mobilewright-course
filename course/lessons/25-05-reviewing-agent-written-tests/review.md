# Review: ORD-007 and ORD-014

Reviewed: the working-tree changes to `tests/cart/order.spec.ts`, `src/screens/cart.screen.ts`
and `docs/scenarios/ordering.md` (against `HEAD`), on 2026-12-10.

## Machine checks

`npm run check` passes: types compile, `✓ 29 files follow the framework rules`, lesson format clean.
So imports, tags, test-ID locators, no sleeps and no `expect` in screens are already covered. The
findings below are what the checker cannot see.

## Must fix

### 1. The "passed 3 runs in a row" claim is not backed by evidence

`docs/scenarios/ordering.md`, ORD-007 and ORD-014 Status lines.

Both say "Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10)".
The only report on disk (`test-results/junit.xml`, 14:40 UTC today) holds **one** run: the two new
tests once on `android` and once on `ios`, all passing. Earlier runs may have happened and been
overwritten, but nothing shows it, and the project rule is that a new test must pass 3 times in a row
before it is reported done.

Wrong result: the catalog tells the next reader the tests are proven stable when only one run is
on record. If one of them flakes on the second run, nobody will think to look at it.

Fix: run them three times on each phone and keep the result, for example
`npx mobilewright test tests/cart/order.spec.ts -g "clearing the cart|placing an order" --repeat-each=3`,
then either keep the wording or change it to what was actually run. Add the two tests to the
table in `docs/VERIFIED.md`, which the change does not touch.

### 2. The scenario file is half staged

`docs/scenarios/ordering.md` (git status `MM`).

The index holds a version where ORD-014 and ORD-015 are added as "Not automated". The working
tree changes ORD-014 and ORD-007 to "Automated". A `git commit` without `git add` again would commit
the test without the matching catalog update, and the catalog would say ORD-014 is not automated
while `order.spec.ts` automates it.

Fix: stage the whole file (or unstage it) so index and working tree agree before anyone commits.

## Consider

### 3. ORD-015 cannot pass: the app hard-codes the order number (probable app bug)

`demo-app/src/screens/CartScreen.tsx:27` sets `setOrderNumber(1042)` on every order.

ORD-015 ("Each order gets its own number", P2) is correctly left "Not automated", but whoever
automates it will see it fail and may be tempted to bend the assertion. Report it now as a
probable bug: *place an order, tap Done, put a Latte in the cart, place an order; expected a
different order number; every order is #1042.* Note it in the ORD-015 Status line.

Related: ORD-014's `/^Order #\d+ is being prepared$/` passes with a constant number, which is
right for ORD-014's purpose. It is also the reason ORD-014 alone tells you nothing about ORD-015.

### 4. ORD-014 largely repeats ORD-001

`tests/cart/order.spec.ts:91-105`.

ORD-001 (`@smoke`, line 19) already places an order and checks `orderNumber` contains "Order #".
ORD-014 adds the title check and an exact sentence. That is a modest gain for a P3 test that
costs another app launch. It is reasonable to keep because it starts by deep link and so fails
for one reason only, but the alternative is to add the `orderTitle` assertion to ORD-001 and
drop ORD-014. Either is fine; pick one deliberately.

### 5. Exact copy in ORD-014 ties the test to wording

`tests/cart/order.spec.ts:100-103`.

`toHaveText('Order placed')` and the full-sentence regex fail if someone changes the copy to
"Order confirmed" or "is on its way", while ordering still works. The test's name is about the
confirmation *screen* being shown. A test that would survive copy changes:
`await expect(cartScreen.orderTitle).toBeVisible()` plus
`await expect(cartScreen.orderNumber).toHaveText(/#\d+/)`. Keep the exact text only if the copy is
part of what you want to protect (the scenario's Expected column does quote it, so this is a judgement call).

### 6. ORD-007 asserts the message instead of the title the scenario promises

`tests/cart/order.spec.ts:83-85`, scenario ORD-007 Expected.

The scenario expects the confirmation to be titled "Clear cart?". The test asserts the message
"This removes every item." because Android reports the title as empty (Known issue 1 in
`docs/VERIFIED.md`). The workaround is sound and the Status line explains it, which is good.
Consider also updating the Expected column so the scenario and the test say the same thing, or
asserting the title on iOS only, so the "Clear cart?" title is still checked somewhere.

The ORD-007 test itself is solid: the cart starts with two items, so "Your cart is empty"
cannot be true before the action, and a broken Clear button makes it fail.

### 7. Order-confirmation locators live on `CartScreen`

`src/screens/cart.screen.ts:12`.

`orderTitle` follows the existing `orderNumber` and `orderDone`, so it is consistent. The app
renders the confirmation as its own view (`testID="order-screen"`), and `CartScreen.expectLoaded`
waits for `cart-title`, which is gone on that view. If more confirmation tests arrive (ORD-012,
ORD-015), an `OrderPlacedScreen` with `loadedMarker = 'order-title'` would let tests wait for it
the normal way. Not needed for this change.

### 8. Formatting differs from the rest of the file

`tests/cart/order.spec.ts:71-105`.

The new tests are spread over many lines; the six existing tests are one line per call. Prettier
or a manual pass would keep the file uniform. Cosmetic.

## What is right

- Both tests start with `order.startWithCart(...)` by deep link, not by tapping through the menu.
- Both are `@regression`, which fits P2/P3 scenarios.
- Data comes from `menu`; the only literals are on-screen copy.
- The new getter uses `this.id('order-title')`, and that test ID exists in the app.
- The ORD-007 comment cites the known issue it works around.
