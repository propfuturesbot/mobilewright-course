# Review: ORD-007 and ORD-014

`npm run check`: passed. Nothing to report from the machine checks.

## Must fix

Nothing.

## Consider

1. tests/cart/order.spec.ts, "placing an order shows the
   confirmation screen": "a customer orders a drink from the menu"
   already places an order and checks "Order #". The only new check
   is the heading, so both tests fail together when ordering breaks.
   Fix: add the heading check to the existing test, or keep this one
   and say why in the pull request.
2. tests/cart/order.spec.ts, "clearing the cart empties it after
   confirmation": ORD-007 expects the dialog titled "Clear cart?";
   the test checks the message. That is right on Android (the title
   is empty there, docs/VERIFIED.md), but now the scenario and the
   test disagree. Fix: change ORD-007's Expected to the message.
