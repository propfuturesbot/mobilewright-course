# Scenarios: ordering

Feature folder: `tests/cart/`. Format: see [README.md](README.md).

Prices used below: Espresso $3.00, Latte $4.00, Masala Chai $2.50, Butter Croissant $2.00. Medium adds $0.50 and Large adds $1.00.

| ID | Title | Priority | Status |
| --- | --- | --- | --- |
| ORD-001 | A customer orders a drink from the menu | P1 | Automated |
| ORD-002 | Changing the quantity changes the total | P2 | Automated |
| ORD-003 | Taking the last one out removes the line | P2 | Automated |
| ORD-004 | Cancelling the confirmation keeps the cart | P2 | Automated |
| ORD-005 | The cart tab shows how many items are in it | P2 | Automated |
| ORD-006 | A link fills the cart | P1 | Automated |
| ORD-007 | Clearing the cart empties it after confirmation | P2 | Automated |
| ORD-008 | Keeping items when asked to clear leaves the cart unchanged | P3 | Automated |
| ORD-009 | The same drink in two sizes makes two lines | P2 | Automated |
| ORD-010 | Adding the same drink and size twice raises the quantity | P2 | Automated |
| ORD-011 | An empty cart says so and offers no order button | P3 | Automated |
| ORD-012 | "Done" after an order returns to an empty cart | P3 | Automated |
| ORD-013 | Signing out empties the cart | P2 | Automated |
| ORD-014 | Placing an order shows the confirmation screen | P3 | Automated |
| ORD-015 | Each order gets its own number | P2 | Automated (fails: probable app bug; marked test.fail on main) |

---

### ORD-001 A customer orders a drink from the menu

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P1 |
| Type | Functional |
| Preconditions | Signed in, on the menu, cart empty. |
| Steps | 1. Open Latte. 2. Choose Large. 3. Tap "Add to cart". 4. Open the cart. 5. Tap "Place order". 6. Confirm. |
| Expected | The item price shows $5.00. "Added Large Latte to your cart" is shown. The cart total is $5.00. The confirmation is titled "Place order?". An order number is shown. |
| Automated by | `tests/cart/order.spec.ts` › a customer orders a drink from the menu |
| Status | Automated. The confirmation dialog is not yet verified on a device. |

### ORD-002 Changing the quantity changes the total

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. Espresso and Butter Croissant in the cart (total $5.00). |
| Steps | 1. Tap + on the Espresso line. |
| Expected | Quantity shows 2. The Espresso line shows $6.00. The total shows $8.00. |
| Automated by | `tests/cart/order.spec.ts` › changing the quantity changes the total |
| Status | Automated |

### ORD-003 Taking the last one out removes the line

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Edge |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap − on the Espresso line. |
| Expected | "Your cart is empty" is shown. |
| Automated by | `tests/cart/order.spec.ts` › taking the last one out removes the line |
| Status | Automated |

### ORD-004 Cancelling the confirmation keeps the cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Negative |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap "Place order". 2. Tap "Cancel". |
| Expected | The total still shows $3.00. No order number is shown. |
| Automated by | `tests/cart/order.spec.ts` › cancelling the confirmation keeps the cart |
| Status | Automated. The confirmation dialog is not yet verified on a device. |

### ORD-005 The cart tab shows how many items are in it

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu, cart empty. |
| Steps | 1. Add a Small Espresso from the menu. 2. Add a Medium Masala Chai from the menu. |
| Expected | The cart tab reads "Cart (2)". |
| Automated by | `tests/cart/order.spec.ts` › the cart tab shows how many items are in it |
| Status | Automated. Reading the tab's text on Android is not yet verified on a device. |

### ORD-006 A link fills the cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P1 |
| Type | Functional |
| Preconditions | App installed. |
| Steps | 1. Open `brewstop://cart?add=1,201`. |
| Expected | The cart opens with a total of $5.00. |
| Automated by | `tests/navigation/deep-links.spec.ts` › a link fills the cart |
| Status | Automated |

### ORD-007 Clearing the cart empties it after confirmation

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. Two different items in the cart. |
| Steps | 1. Tap "Clear cart". 2. Tap "Clear". |
| Expected | The confirmation is titled "Clear cart?". Afterwards "Your cart is empty" is shown. |
| Automated by | `tests/cart/order.spec.ts` › clearing the cart empties it after confirmation |
| Status | Automated. Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10). Asserts the alert's message ("This removes every item."), not its title: Android reports the title as empty. |

### ORD-008 Keeping items when asked to clear leaves the cart unchanged

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Negative |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap "Clear cart". 2. Tap "Keep items". |
| Expected | The total still shows $3.00. |
| Automated by | `tests/cart/order.spec.ts` › keeping items when asked to clear leaves the cart unchanged |
| Status | Automated. Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10). |

### ORD-009 The same drink in two sizes makes two lines

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Edge |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Add a Small Latte. 2. Add a Large Latte. 3. Open the cart. |
| Expected | Two lines: "Small Latte" at $4.00 and "Large Latte" at $5.00. The total is $9.00. |
| Automated by | — |
| Status | Automated by `tests/cart/order.spec.ts` › "the same drink in two sizes makes two lines". Cart line test IDs include the size (`cart-qty-5-large`). Not yet verified on a device. |

### ORD-010 Adding the same drink and size twice raises the quantity

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Open Espresso. 2. Tap "Add to cart" twice. 3. Open the cart. |
| Expected | One Espresso line with quantity 2 and a total of $6.00. |
| Automated by | `tests/cart/order.spec.ts` › adding the same drink and size twice raises the quantity |
| Status | Automated. Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10). Waits for the tab to read "Cart (2)" before leaving the item screen, so the second add is not lost (docs/VERIFIED.md, 4). |

### ORD-011 An empty cart says so and offers no order button

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Open the cart. |
| Expected | "Your cart is empty" is shown. There is no "Place order" button. |
| Automated by | `tests/cart/order.spec.ts` › an empty cart says so and offers no order button |
| Status | Automated. Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10). |

### ORD-012 "Done" after an order returns to an empty cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | An order has just been placed; the order number is on screen. |
| Steps | 1. Tap "Done". |
| Expected | "Your cart is empty" is shown. The cart tab reads "Cart". |
| Automated by | `tests/cart/order.spec.ts` › "Done" after an order returns to an empty cart |
| Status | Automated. Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10). The first batch failed once on Android: the "Place order?" dialog was not seen within the timeout (setup step, `placeOrderAnd`). Not reproduced in 33 later Android runs of tests that place an order (17 of them this test); cause unknown. |

### ORD-013 Signing out empties the cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Open Settings. 2. Sign out and confirm. 3. Sign in again. 4. Open the cart. |
| Expected | "Your cart is empty" is shown. |
| Automated by | `tests/cart/order.spec.ts` › signing out empties the cart |
| Status | Automated. Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10). Step 3 signs in with the deep link, not the form; the link does not change the cart. |

### ORD-014 Placing an order shows the confirmation screen

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap "Place order". 2. Confirm. |
| Expected | "Order placed" is shown, with "Order #… is being prepared". |
| Automated by | `tests/cart/order.spec.ts` › placing an order shows the confirmation screen |
| Status | Automated. Passed 3 runs in a row on the Android emulator and the iPhone simulator (2026-12-10). |

### ORD-015 Each order gets its own number

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Place the order. 2. Tap "Done". 3. Put a Latte in the cart. 4. Place the order. |
| Expected | The second order's number is different from the first. |
| Automated by | `tests/cart/order.spec.ts` › each order gets its own number |
| Status | Automated. Fails 3 of 3 runs on the Android emulator and the iPhone simulator (2026-12-10): both orders show "Order #1042". Probable app bug: `demo-app/src/screens/CartScreen.tsx` always calls `setOrderNumber(1042)`. |
