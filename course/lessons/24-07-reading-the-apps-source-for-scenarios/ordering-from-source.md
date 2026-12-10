# Ordering: rules found in the source

Read: `demo-app/App.tsx`, `demo-app/src/screens/CartScreen.tsx` (prices from `demo-app/src/data.ts`).
Compared with `docs/scenarios/ordering.md` (ORD-001 to ORD-013).
Only rules that a customer cannot see on screen, and that have no scenario yet, are listed.
The "Expected" field is what the customer should see. Where the code does something else, the Source line says so and the Status says "Looks like a bug".
Nothing here has been run on a phone yet.

Prices used below: Espresso (id 1) $3.00, Latte (id 5) $4.00, Butter Croissant (id 201) $2.00. Medium adds $0.50 and Large adds $1.00.

| ID | Title | Priority | Status |
| --- | --- | --- | --- |
| ORD-014 | Each order gets its own number | P2 | Not automated. Looks like a bug. |
| ORD-015 | Emptying a cart after an order does not show "Order placed" again | P2 | Not automated. Looks like a bug. |
| ORD-016 | The order number stays available after leaving the cart tab | P3 | Not automated. Product question. |
| ORD-017 | A cart link adds every drink as Small | P2 | Not automated |
| ORD-018 | A cart link adds to the items already in the cart | P2 | Not automated |
| ORD-019 | A cart link that names a drink twice adds two | P3 | Not automated |
| ORD-020 | A cart link ignores items that are not on the menu | P3 | Not automated |
| ORD-021 | A cart link signs in the demo user when nobody is signed in | P3 | Not automated. Risk if it ships. |
| ORD-022 | Signing out through the login link empties the cart | P2 | Not automated. Looks like a bug. |
| ORD-023 | The cart is empty after the app restarts | P3 | Not automated. Product question. |
| ORD-024 | The cart tab counts cups, not lines | P3 | Not automated |
| ORD-025 | The size charge is added to every cup | P2 | Not automated |
| ORD-026 | Quantity has no upper limit | P3 | Not automated. Product question. |
| ORD-027 | Cart lines stay in the order they were added | P3 | Not automated |

---

### ORD-014 Each order gets its own number

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap "Place order" and confirm. 2. Note the order number. 3. Tap "Done". 4. Put a Latte in the cart. 5. Tap "Place order" and confirm. |
| Expected | The second order's number is different from the first. |
| Source | `CartScreen.tsx:27`: `setOrderNumber(1042)`. Every order is "Order #1042". |
| Automated by | — |
| Status | Not automated. Looks like a bug. |

### ORD-015 Emptying a cart after an order does not show "Order placed" again

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Edge |
| Preconditions | Signed in. An order has just been placed; "Order placed" is on screen. |
| Steps | 1. Open `brewstop://cart?add=1`. 2. Tap − on the Espresso line (or tap "Clear cart" and confirm). |
| Expected | "Your cart is empty" is shown. No order number is shown. |
| Source | `CartScreen.tsx:17,39`: the order number is only reset by "Done". The order screen shows whenever an order number is set and the cart is empty. The link in step 1 keeps the cart screen open (`App.tsx:89-95`), so the old number survives. Emptying the cart then shows "Order placed / Order #1042 is being prepared" for an order that was never placed. |
| Automated by | — |
| Status | Not automated. Looks like a bug. |

### ORD-016 The order number stays available after leaving the cart tab

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in. An order has just been placed; "Order placed" is on screen. |
| Steps | 1. Tap the Menu tab. 2. Tap the Cart tab. |
| Expected | To be decided. The code shows "Your cart is empty"; the order number is gone and cannot be found again. |
| Source | `CartScreen.tsx:17`: the order number lives only inside the cart screen. Switching tabs removes the screen (`App.tsx:175`), so the number is lost. No order is stored anywhere. |
| Automated by | — |
| Status | Not automated. Product question: should a customer be able to see their order number again? |

### ORD-017 A cart link adds every drink as Small

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Open `brewstop://cart?add=5`. |
| Expected | One line, "Small Latte", at $4.00. |
| Source | `App.tsx:93`: `addToCart(item, 'Small')`. A link cannot choose a size. |
| Automated by | — |
| Status | Not automated |

### ORD-018 A cart link adds to the items already in the cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. One Large Latte in the cart. |
| Steps | 1. Open `brewstop://cart?add=1`. |
| Expected | Two lines: "Large Latte" at $5.00 and "Small Espresso" at $3.00. The total is $8.00. |
| Source | `App.tsx:90-94`: the link calls `addToCart` for each item; it never empties the cart first. |
| Automated by | — |
| Status | Not automated. Note for test authors: `order.startWithCart()` does not give an empty cart if the app still holds items from earlier. |

### ORD-019 A cart link that names a drink twice adds two

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Open `brewstop://cart?add=1,1`. |
| Expected | One "Small Espresso" line with quantity 2, at $6.00. |
| Source | `App.tsx:61-66,91-94`: each id is added in turn, and the same item and size raises the quantity instead of adding a line. |
| Automated by | — |
| Status | Not automated |

### ORD-020 A cart link ignores items that are not on the menu

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Negative |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Open `brewstop://cart?add=1,999,abc`. |
| Expected | The cart opens with one "Small Espresso" line at $3.00. No error is shown. |
| Source | `App.tsx:90-93`: ids that are not numbers (or are 0) are dropped by `.filter(Boolean)`; ids not in `MENU` are skipped. The customer is never told an item was left out. |
| Automated by | — |
| Status | Not automated |

### ORD-021 A cart link signs in the demo user when nobody is signed in

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed out, on the sign-in screen. |
| Steps | 1. Open `brewstop://cart?add=1`. 2. Open Settings. |
| Expected | The cart opens with a Small Espresso. Settings shows demo@brewstop.app. |
| Source | `App.tsx:83`: `setUser((u) => u ?? demo)`. Any link except `login` signs the demo user in, with no password. |
| Automated by | — |
| Status | Not automated. A deliberate test hook; it would be a security hole in a store build. Check that release builds turn it off. |

### ORD-022 Signing out through the login link empties the cart

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Edge |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Open `brewstop://login`. 2. Sign in as the demo user with the form. 3. Open the cart. |
| Expected | "Your cart is empty" is shown, as after signing out from Settings (ORD-013). |
| Source | `App.tsx:78-81`: the login link sets the user to nobody but does not empty the cart, favourites or remembered user. Signing out from Settings does all three (`App.tsx:135-143`). In the code, the Espresso is still in the cart and the tab reads "Cart (1)". `brewstop://login?as=demo` (used by `auth.startSignedIn()`) keeps the cart too. |
| Automated by | — |
| Status | Not automated. Looks like a bug. |

### ORD-023 The cart is empty after the app restarts

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in with "Remember me" on. One Espresso in the cart. |
| Steps | 1. Close the app completely. 2. Open it again. 3. Open the cart. |
| Expected | To be decided. The code shows the customer still signed in, with "Your cart is empty" and a "Cart" tab with no count. |
| Source | `App.tsx:58`: the cart is kept only in memory. The remembered user is saved to storage (`App.tsx:109-111,159`); the cart is not. |
| Automated by | — |
| Status | Not automated. Product question: should a remembered customer get their cart back? |

### ORD-024 The cart tab counts cups, not lines

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap + on the Espresso line twice. |
| Expected | The cart tab reads "Cart (3)". |
| Source | `App.tsx:203`: the count adds up quantities. ORD-005 uses two different items, so it cannot tell the two rules apart. |
| Automated by | — |
| Status | Not automated |

### ORD-025 The size charge is added to every cup

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in. One Large Latte in the cart. |
| Steps | 1. Tap + on the Large Latte line. |
| Expected | Quantity shows 2. The line shows $10.00 (not $9.00). The total shows $10.00. |
| Source | `CartScreen.tsx:14`: `(price + SIZE_EXTRA[size]) * quantity`. Existing quantity scenarios use Small only, where the extra is $0. |
| Automated by | — |
| Status | Not automated |

### ORD-026 Quantity has no upper limit

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in. One Espresso in the cart. |
| Steps | 1. Tap + on the Espresso line 99 times. |
| Expected | To be decided. The code shows quantity 100, a line of $300.00 and "Cart (100)"; the + button never turns off. |
| Source | `App.tsx:180-183`: + adds 1 with no maximum. Only the lower end is handled (a line at 0 is removed). |
| Automated by | — |
| Status | Not automated. Product question: should there be a maximum per line or per order? |

### ORD-027 Cart lines stay in the order they were added

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, cart empty. |
| Steps | 1. Open `brewstop://cart?add=1,201`. 2. Tap + on the Espresso line. |
| Expected | Espresso is still the first line and Butter Croissant the second. |
| Source | `App.tsx:64-65,182`: new lines go at the end; changing a quantity updates the line where it is. |
| Automated by | — |
| Status | Not automated |

---

## Probable bugs

| Scenario | Step | Expected | What the code does |
| --- | --- | --- | --- |
| ORD-014 | Place a second order | A new order number | Every order is #1042 (`CartScreen.tsx:27`) |
| ORD-015 | Empty a cart that a link filled while "Order placed" was showing | "Your cart is empty" | "Order placed / Order #1042" for an order that was never placed (`CartScreen.tsx:39`) |
| ORD-022 | Sign out with `brewstop://login`, sign in again | Empty cart, as with Settings › Sign out | The old cart is still there (`App.tsx:78-81`) |

Also worth raising: ORD-021 (any link signs in without a password) must not reach a store build.

## Rules checked and already covered

- The same drink in two sizes makes two lines; the same size raises the quantity (`App.tsx:63`): ORD-009, ORD-010.
- A line at quantity 0 is removed (`App.tsx:182`): ORD-003.
- "Place order" empties the cart; "Done" clears the order number: ORD-001, ORD-012.
- Signing out from Settings empties the cart (`App.tsx:138`): ORD-013.
- No order button on an empty cart (`CartScreen.tsx:54`): ORD-011.
