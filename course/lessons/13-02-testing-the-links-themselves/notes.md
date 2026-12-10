# 13.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment (`video/lectures/13-02-code/spec.json`).
- Start: sign-in screen on both phones.
- Stills: `13-02/ios-login.png`, `android-login.png`, `ios-cart.png`/`android-cart.png` (Small Espresso + Small Butter
  Croissant, $5.00).
- Deliberate failure: `cart?add=1,201` -> `cart?add=1,1` (one Espresso line with quantity 2, no croissant line).
  Expected: test 1 fails on the croissant line on both phones.
- Facts: tests 1 and 2 mirror the device-verified tests in tests/navigation/deep-links.spec.ts (both pass on both
  phones). Line names "Small Espresso" etc. and test IDs `cart-line-name-<id>-<size>` come from CartScreen.tsx and
  tests/cart/order.spec.ts.
- Test 3 is new: `brewstop://item/999` is not in MENU, so `handleLink` sets the Menu tab and opens no item
  (demo-app/App.tsx). TODO(verify) on both phones.
- TODO(verify): the failure text for a missing element in `toHaveText` (terminal is a guess).
