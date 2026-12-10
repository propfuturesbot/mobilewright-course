# Reuse list for ORD-007

Scenario: clearing the cart empties it after confirmation.
(docs/scenarios/ordering.md:103)

## Fixtures

- test, expect, menu: the one import line.
  (src/fixtures/index.ts:46, :68, :72)
- order fixture. (src/fixtures/index.ts:64)
- cartScreen fixture. (src/fixtures/index.ts:55)

## Arrange: signed in, two different items in the cart

- order.startWithCart([menu.espresso, menu.butterCroissant])
  Opens the cart through a deep link and waits for it.
  (src/flows/order.flow.ts:35)
- It builds the link with links.cart(ids).
  (src/utils/deeplinks.ts:12)
- The link signs the demo user in first, so no
  auth.startSignedIn() is needed. (demo-app/App.tsx:36)
- menu.espresso and menu.butterCroissant.
  (src/data/menu.ts:6, :9)

## Act: tap "Clear cart", then "Clear"

- cartScreen.clearAnd('accept'): taps cart-clear, accepts
  the dialog, returns what it said.
  (src/screens/cart.screen.ts:33)
- It uses answerDialog, which starts waiting before the
  tap. (src/utils/dialogs.ts:11)
- The returned DialogSeen has type, title, message and
  buttons. (src/utils/dialogs.ts:5)

## Assert

- cartScreen.emptyMessage, test ID cart-empty, shows
  "Your cart is empty". (src/screens/cart.screen.ts:8)
- dialog.message is "This removes every item."
  (demo-app/src/screens/CartScreen.tsx:34)

## Missing

- No new getter, flow, util or data is needed.
- One gap: the scenario expects the title "Clear cart?",
  but Android reports an alert title as empty.
  (docs/VERIFIED.md:79, known issue 1)
  Assert dialog.message on both phones. Check the title
  only if the scenario is changed to say iOS only.

## Closest test to copy

- "cancelling the confirmation keeps the cart"
  (tests/cart/order.spec.ts:41): same startWithCart, then
  a cartScreen ...And(answer) dialog helper.
- Take the empty-cart assertion from line 38 and the
  dialog.message assertion from lines 16-18.
