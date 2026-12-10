# House style, from three tests

Read: tests/cart/order.spec.ts, tests/settings/settings.spec.ts
and tests/menu/menu.spec.ts.

1. Imports. One line, from '../../src/fixtures' only: test,
   expect, and just the data the file uses (menu, users,
   links, priceOf...). (order.spec.ts:1, settings.spec.ts:1)
2. Describe blocks. One test.describe per file, named after
   the feature in a word: 'Ordering', 'Settings', 'Menu'.
   (order.spec.ts:3, settings.spec.ts:3, menu.spec.ts:3)
3. Test names. Plain lower-case sentences about what the app
   does, no "should" and no "test":
   'taking the last one out removes the line'.
   (order.spec.ts:33, menu.spec.ts:22)
4. Tags. Every test passes { tag: [...] } as its second
   argument: '@smoke' or '@regression'. Each file has exactly
   one @smoke test, and it comes first.
   (order.spec.ts:4, settings.spec.ts:9, menu.spec.ts:8)
5. How a test starts. With a deep link, never the sign-in
   form: auth.startSignedIn(), order.startWithCart([...]), or
   navigator.open(links.settings) + expectLoaded(). When every
   test starts the same way, it goes in test.beforeEach.
   (order.spec.ts:23, settings.spec.ts:4-7, menu.spec.ts:4-6)
6. Layout. Arrange, act, assert, with a blank line between
   each part. Fixtures are destructured in the signature and
   named after the screen or flow: cartScreen, order, tabs.
   (order.spec.ts:33-38, menu.spec.ts:28-32)
7. Test data. Items, users and prices by name: menu.espresso,
   users.standard.email, priceOf(), money(). Only words shown
   on screen are literals: 'Your cart is empty'.
   (order.spec.ts:24, settings.spec.ts:10, order.spec.ts:38)
8. Dialogs. A screen method answers it, placeOrderAnd /
   signOutAnd('accept' | 'dismiss'), and returns the dialog.
   Check dialog.message, not the title, with a comment saying
   why. (order.spec.ts:16-18, settings.spec.ts:33-36)
9. What none of them ever does: call getBy..., build a screen
   with new, sleep or waitForTimeout, type a password or an
   email, use the sign-in form, call app.clearData(), or use
   if / for. The screen does the finding, the assertion does
   the waiting. (e.g. order.spec.ts:26-28,
   settings.spec.ts:37 waits via expectLoaded)
