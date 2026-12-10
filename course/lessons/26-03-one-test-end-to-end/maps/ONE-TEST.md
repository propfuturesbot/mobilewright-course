# One test, end to end

Test: "changing the quantity changes the total"
Spec: tests/cart/order.spec.ts:22, tag @regression
Traced from the working tree at commit af4fc40 (2026-12-10).
Every file and line below was read, not guessed.

## The whole trip

```mermaid
sequenceDiagram
  participant S as order.spec.ts
  participant F as fixtures
  participant O as OrderFlow
  participant U as links + Navigator
  participant C as CartScreen
  participant A as Brew Stop app
  S->>F: asks for order and cartScreen
  F->>C: new CartScreen(screen, os)
  F->>O: new OrderFlow(navigator, ..., cartScreen)
  S->>O: startWithCart([espresso, butterCroissant])
  O->>U: links.cart([1, 201])
  U-->>O: brewstop://cart?add=1,201
  O->>U: navigator.open(url)
  U->>A: device.openUrl(url)
  U->>A: iOS only: tap "Open" if asked
  A->>A: handleLink adds 1 and 201, Small
  O->>C: expectLoaded()
  C->>A: wait for getByTestId('cart-title')
  S->>C: expect(total) is $5.00
  S->>C: increase(menu.espresso)
  C->>C: line('plus', espresso, 'Small')
  C->>A: tap getByTestId('cart-plus-1-small')
  A->>A: onChangeQuantity(0, 1)
  S->>C: expect qty 2 and line total $6.00
  S->>C: expect(total) is $8.00
```

## Step by step

### 1. The spec asks for two fixtures

- `tests/cart/order.spec.ts:22` names `{ order, cartScreen }`.
- `tests/cart/order.spec.ts:1` imports `test`, `expect`,
  `menu`, `money` and `priceOf` from `src/fixtures` only.

### 2. The fixtures build the objects

- `src/fixtures/index.ts:55` cartScreen is
  `new CartScreen(screen, os)`.
- `src/fixtures/index.ts:47` os is the project's platform.
- `src/fixtures/index.ts:61` navigator is
  `new Navigator(device, screen, os)`.
- `src/fixtures/index.ts:64` order is `new OrderFlow(...)`,
  given navigator, menuScreen, itemScreen, cartScreen, tabs.

### 3. The flow starts the test in a cart

- `tests/cart/order.spec.ts:23` calls
  `order.startWithCart([menu.espresso, menu.butterCroissant])`.
- `src/flows/order.flow.ts:35` startWithCart. Line 36 wraps
  it in a report step: "Start with Espresso, Butter
  Croissant in the cart".
- `src/data/menu.ts:6` espresso is id 1, price 3.0.
- `src/data/menu.ts:9` butterCroissant is id 201, price 2.0.
- `src/flows/order.flow.ts:37` maps the drinks to ids and
  calls `navigator.open(links.cart([1, 201]))`.

### 4. The utils open the deep link

- `src/utils/deeplinks.ts:12` links.cart returns
  `brewstop://cart?add=1,201`.
- `src/utils/navigator.ts:20` open(url).
- `src/utils/navigator.ts:21` `device.openUrl(url)`.
- `src/utils/navigator.ts:22` on Android it stops here.
- `src/utils/navigator.ts:23` on iOS it looks for the
  system "Open" button by role (iOS's prompt, not the app's),
  waits up to 2 s (line 25) and taps it if shown (line 28).

### 5. The app fills the cart

- `demo-app/App.tsx:115` the url listener calls handleLink.
- `demo-app/App.tsx:38` parseLink splits out `add=1,201`.
- `demo-app/App.tsx:83` signs the demo user in if needed.
- `demo-app/App.tsx:89` the cart branch adds each id as
  Small through addToCart (line 61), then shows the cart
  tab (line 95).

### 6. The flow waits for the cart screen

- `src/flows/order.flow.ts:38` `this.cart.expectLoaded()`.
- `src/screens/base.screen.ts:30` expectLoaded asserts
  `this.id(this.loadedMarker)` is visible (line 31).
- `src/screens/cart.screen.ts:6` loadedMarker is
  `cart-title`.
- `demo-app/src/screens/CartScreen.tsx:53` is
  `<Heading testID="cart-title">`.
- `demo-app/src/ui.tsx:56` Heading puts testID on its Text.

### 7. The first assertion: total before

- `tests/cart/order.spec.ts:24` expects `cartScreen.total`
  to read `money(3.0 + 2.0)`, which is `$5.00`.
- `src/screens/cart.screen.ts:9` total is
  `this.id('cart-total')`.
- `demo-app/src/screens/CartScreen.tsx:85` the Text with
  `testID="cart-total"` shows `money(total)` (line 86).

### 8. The action: tap plus on the espresso line

- `tests/cart/order.spec.ts:26`
  `cartScreen.increase(menu.espresso)`.
- `src/screens/cart.screen.ts:20` increase; size defaults
  to Small.
- `src/screens/cart.screen.ts:21`
  `this.line('plus', drink, size).tap()`.

### 9. The locator and the test ID

- `src/screens/cart.screen.ts:15` line() builds
  `cart-${part}-${drink.id}-${size.toLowerCase()}`,
  so the test ID is `cart-plus-1-small`.
- `src/screens/base.screen.ts:25` id(testId) returns
  `this.screen.getByTestId(testId)` (line 26).
- getByTestId reads the iOS accessibility identifier and
  the Android resource-id (CLAUDE.md, "Facts").

### 10. The element in the app

- `demo-app/src/screens/CartScreen.tsx:62` key is
  `${l.item.id}-${l.size.toLowerCase()}`, so `1-small`.
- `demo-app/src/screens/CartScreen.tsx:78` is
  ``<Button testID={`cart-plus-${key}`} title="+" ...>``.
- `demo-app/src/ui.tsx:30` Button passes testID to a
  Pressable with role button and label "+" (lines 33-35).
- The tap runs `onChangeQuantity(i, 1)`
  (`demo-app/src/screens/CartScreen.tsx:78`).
- `demo-app/App.tsx:180` adds 1 to that line's quantity.

### 11. The assertions after the tap

- `tests/cart/order.spec.ts:28` quantity is `'2'`.
  Getter `src/screens/cart.screen.ts:18`, test ID
  `cart-qty-1-small`, element
  `demo-app/src/screens/CartScreen.tsx:75`.
- `tests/cart/order.spec.ts:29` line total is
  `priceOf(menu.espresso, 'Small', 2)`, which is `$6.00`.
  priceOf is `src/data/menu.ts:22`. Getter
  `src/screens/cart.screen.ts:17`, test ID
  `cart-line-total-1-small`, element
  `demo-app/src/screens/CartScreen.tsx:69`.
- `tests/cart/order.spec.ts:30` total is
  `money(3.0 * 2 + 2.0)`, which is `$8.00`.
- `src/data/menu.ts:19` money formats like the app's own
  `demo-app/src/data.ts:70`.
- The app's prices come from `demo-app/src/data.ts:44`
  (coffee from id 1 at 3.0) and line 46 (bakery from
  id 201 at 2.0), so the data layer matches the app.

## What to notice

- The spec never locates an element. Every test ID lives
  in `src/screens/cart.screen.ts`.
- The test ID is built the same way on both sides: drink
  id plus lower-case size (cart.screen.ts:15 and
  CartScreen.tsx:62).
- Only two calls act on the phone: `device.openUrl` and
  the tap. expectLoaded and each `expect` read the screen
  and retry until they pass; there is no sleep anywhere.
- The iOS "Open" prompt is the one platform difference,
  and it is hidden in `src/utils/navigator.ts`.
