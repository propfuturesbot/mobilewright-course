# Ordering: rules found in the source

Read: `demo-app/App.tsx`, `demo-app/src/screens/CartScreen.tsx`.
Compared with `docs/scenarios/ordering.md` (ORD-001 to ORD-013).
Only rules with no scenario yet are listed.

### ORD-014 Placing an order shows the confirmation screen

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap "Place order". 2. Confirm. |
| Expected | "Order placed" is shown, with "Order #… is being prepared". |
| Source | `CartScreen.tsx`: the order screen (`order-title`, `order-number`). |
| Automated by | — |
| Status | Not automated |

### ORD-015 Each order gets its own number

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Place the order. 2. Tap "Done". 3. Put a Latte in the cart. 4. Place the order. |
| Expected | The second order's number is different from the first. |
| Source | `CartScreen.tsx`: `setOrderNumber(1042)`. Every order is #1042. |
| Automated by | — |
| Status | Not automated. Looks like a bug. |

### ORD-016 A cart link adds every drink as Small

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Edge |
| Preconditions | App installed. |
| Steps | 1. Open `brewstop://cart?add=5`. |
| Expected | The cart has one line, "Small Latte". |
| Source | `App.tsx`: `addToCart(item, 'Small')` in the link handler. |
| Automated by | — |
| Status | Not automated |

### ORD-017 A cart link ignores items that are not on the menu

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Negative |
| Preconditions | App installed. |
| Steps | 1. Open `brewstop://cart?add=1,999`. |
| Expected | The cart has one line, "Small Espresso". No error is shown. |
| Source | `App.tsx`: `if (item) addToCart(...)`. Unknown ids are skipped. |
| Automated by | — |
| Status | Not automated |

### ORD-018 A cart link signs the demo user in first

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed out. |
| Steps | 1. Open `brewstop://cart?add=1`. |
| Expected | The cart opens, signed in as the demo user. |
| Source | `App.tsx`: "A link that needs a signed-in user signs the demo user in first." |
| Automated by | — |
| Status | Not automated |
