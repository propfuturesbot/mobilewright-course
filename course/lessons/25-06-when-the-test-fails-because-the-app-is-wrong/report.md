# ORD-015: probable app bug

- Test: tests/cart/order.spec.ts › each order gets its own number
- Runs: failed 3 of 3 on Android and 3 of 3 on iOS, at the same
  step, the last assertion.
- Step: place a second order after tapping "Done".
- Expected: an order number different from the first order's.
- Actual: both orders show "Order #1042 is being prepared".
- Evidence: demo-app/src/screens/CartScreen.tsx sets the number
  with `setOrderNumber(1042)` for every order.
- I did not change the assertion. ORD-015's status is now
  "Blocked: app bug, every order is #1042".
