# House style, from three tests

Read: tests/cart/order.spec.ts, tests/settings/settings.spec.ts
and tests/menu/menu.spec.ts.

1. One import line, from src/fixtures: test, expect and the
   data the file needs. (order.spec.ts:1)
2. One test.describe per file, named after the feature:
   'Ordering', 'Settings', 'Menu'. (order.spec.ts:3)
3. Test names are sentences about the app, lower case:
   'taking the last one out removes the line'.
   (order.spec.ts:33)
4. Every test has { tag: ['@smoke'] } or ['@regression'].
   One @smoke test per file. (menu.spec.ts:8)
5. Start in the right state with a deep link:
   order.startWithCart, auth.startSignedIn, or
   navigator.open in a beforeEach. (order.spec.ts:34)
6. Arrange, act, assert, with a blank line between them.
   (order.spec.ts:34-38)
7. Data by name: menu.espresso, priceOf(), money(). Words
   on screen as literals: 'Your cart is empty'.
   (order.spec.ts:38)
8. Dialogs: check dialog.message, not the title, with a
   comment that says why. (settings.spec.ts:35-36)
9. Not in any of the three: getBy..., sleeps, emails,
   new SomeScreen(...).
