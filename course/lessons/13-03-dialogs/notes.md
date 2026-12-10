# 13.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~100 s) + IDE segment (`video/lectures/13-03-code/spec.json`).
- Start: any screen (each test deep-links to a cart with Espresso + Butter Croissant, $5.00).
- Stills: `13-03/ios-login.png`, `android-login.png`, `ios-cart.png`/`android-cart.png`,
  `ios-place-order.png`/`android-place-order.png` (the "Place order?" system alert open: capture by hand, the
  test answers it instantly), `ios-order.png`/`android-order.png` ("Order #1042 is being prepared").
- Deliberate failure: `await dialog.accept();` -> `await dialog.dismiss();` (line 24, only occurrence). Test 1 fails
  at `order-number` (never appears); tests 2 and 3 pass.
- Facts: alert texts and buttons come from demo-app/src/screens/CartScreen.tsx ("Place order?" / "Your total is
  $5.00." / Cancel, Place order; "Clear cart?" / Keep items, Clear). `waitForEvent` + `accept`/`dismiss` on these
  alerts is device-verified (tests/cart/order.spec.ts via src/utils/dialogs.ts). Android empty title and upper-case
  buttons: VERIFIED.md known issue 1. `screen.on('dialog')` is device-verified for permission prompts
  (tests/stores). `dialog.tap(name)` is case-insensitive per node_modules/@mobilewright/core/dist/dialog.d.ts.
  "Dialogs are detected while an action or expect() polls the screen": screen.d.ts.
- TODO(verify): `dialog.tap('Keep items')` on both phones (not used anywhere in the repo yet).
- TODO(verify): that `accept()` on "Clear cart?" presses Clear (the destructive button) on both phones; the repo
  has `CartScreen.clearAnd` but no test calls it. If accept picks Keep items, use `dialog.tap('Clear')` in test 3.
- TODO(verify): the exact failure output for a missing `order-number` (terminal is a guess).
