# One test, end to end

Test: "changing the quantity changes the total"
File: tests/cart/order.spec.ts:22

```mermaid
sequenceDiagram
  participant T as test
  participant F as fixtures
  participant O as OrderFlow
  participant N as Navigator
  participant C as CartScreen
  participant P as phone
  T->>F: asks for order and cartScreen
  T->>O: startWithCart([espresso, croissant])
  O->>N: open(links.cart([1, 201]))
  N->>P: openUrl brewstop://cart?add=1,201
  O->>C: expectLoaded(): wait for cart-title
  T->>C: increase(menu.espresso)
  C->>P: tap getByTestId('cart-plus-1-small')
  T->>C: expect(total).toHaveText('$8.00')
```

## Step by step

1. The runner builds only the fixtures the test names:
   order and cartScreen. (src/fixtures/index.ts:55, :64)
2. order.startWithCart opens the link from links.cart.
   (src/flows/order.flow.ts:35, src/utils/deeplinks.ts:12)
3. navigator.open calls device.openUrl, then on iOS taps
   "Open" on the system prompt. (src/utils/navigator.ts:20)
4. The flow waits for the cart's loaded marker, cart-title.
   (src/screens/cart.screen.ts:6, base.screen.ts:30)
5. cartScreen.increase builds the test ID from the drink
   and the size: cart-plus-1-small. (cart.screen.ts:15)
6. BaseScreen.id turns it into getByTestId, and Mobilewright
   taps it on the phone. (src/screens/base.screen.ts:25)
7. The app gave the button that ID: cart-plus-${key}, and
   key is 1-small. (demo-app/src/screens/CartScreen.tsx:78)
8. The expected total comes from the data layer:
   money(3.00 * 2 + 2.00) is $8.00. (src/data/menu.ts:19)
