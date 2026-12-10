# Reuse list for ORD-007

Scenario: clearing the cart empties it after confirmation.
(docs/scenarios/ordering.md, ORD-007)

## Arrange: two different items in the cart

- order.startWithCart([menu.espresso, menu.butterCroissant])
  Fills the cart with a deep link, no taps.
  (src/flows/order.flow.ts:35)
- menu.espresso and menu.butterCroissant.
  (src/data/menu.ts:6, :9)

## Act: tap "Clear cart", then "Clear"

- cartScreen.clearAnd('accept'): taps cart-clear, answers
  the dialog, returns what it said.
  (src/screens/cart.screen.ts:33)
- It uses answerDialog, which starts waiting before the
  tap. (src/utils/dialogs.ts:11)

## Assert

- cartScreen.emptyMessage, test ID cart-empty.
  (src/screens/cart.screen.ts:8)
- dialog.message, not dialog.title: Android reports the
  title as empty. (docs/VERIFIED.md, known issue 1)

## Missing

- Nothing. No new getter, flow or data is needed.
- Closest test to copy: "taking the last one out removes
  the line". (tests/cart/order.spec.ts:33)
