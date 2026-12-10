# 12.9 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~65 s) + IDE segment (`video/lectures/12-09-code/spec.json`).
- Start: any screen (the test deep-links to the cart; the app is relaunched before the test anyway).
- Stills: `12-09/ios-login.png`, `android-login.png`, `ios-cart.png`/`android-cart.png` (Espresso + Croissant, $5.00),
  `ios-two.png`/`android-two.png` (espresso quantity 2, $8.00), and `12-09/report-steps.png`: a screenshot of the HTML
  report (`npx mobilewright show-report`) after the `fail` run, with the failed test open and its four steps
  visible, "check the new total" red. Shown as a REPORT window (`run: report`, MANUAL).
- Deliberate failure: `'$8.00'` -> `'$9.00'` (line 27, only occurrence).
- Facts: `brewstop://cart?add=1,201` = Espresso $3.00 + Butter Croissant $2.00 = $5.00 (tests/navigation/deep-links,
  src/data/menu.ts); cart test IDs `cart-plus-<id>-<size>`, `cart-qty-<id>-<size>` (demo-app CartScreen.tsx,
  src/screens/cart.screen.ts). `test.step` is used by every flow in src/flows (ARCHITECTURE.md, layer 5).
- New lesson code, not yet run on a device. TODO(verify): the list reporter's failure output names the step (the
  terminal line "check the new total" is a guess; the HTML report certainly nests actions under steps).
