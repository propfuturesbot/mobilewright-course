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
| ORD-008 | Keeping items when asked to clear leaves the cart unchanged | P3 | Not automated |
| ORD-009 | The same drink in two sizes makes two lines | P2 | Automated |
| ORD-010 | Adding the same drink and size twice raises the quantity | P2 | Not automated |
| ORD-011 | An empty cart says so and offers no order button | P3 | Not automated |
| ORD-012 | "Done" after an order returns to an empty cart | P3 | Not automated |
| ORD-013 | Signing out empties the cart | P2 | Not automated |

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
| Status | Automated |

### ORD-008 Keeping items when asked to clear leaves the cart unchanged

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Negative |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap "Clear cart". 2. Tap "Keep items". |
| Expected | The total still shows $3.00. |
| Automated by | — |
| Status | Not automated |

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
| Automated by | — |
| Status | Not automated |

### ORD-011 An empty cart says so and offers no order button

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Open the cart. |
| Expected | "Your cart is empty" is shown. There is no "Place order" button. |
| Automated by | — |
| Status | Not automated |

### ORD-012 "Done" after an order returns to an empty cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | An order has just been placed; the order number is on screen. |
| Steps | 1. Tap "Done". |
| Expected | "Your cart is empty" is shown. The cart tab reads "Cart". |
| Automated by | — |
| Status | Not automated |

### ORD-013 Signing out empties the cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Open Settings. 2. Sign out and confirm. 3. Sign in again. 4. Open the cart. |
| Expected | "Your cart is empty" is shown. |
| Automated by | — |
| Status | Not automated |
