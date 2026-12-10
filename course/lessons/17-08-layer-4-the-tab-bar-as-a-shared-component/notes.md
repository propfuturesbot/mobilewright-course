# 17.8 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment (`video/lectures/17-08-code/spec.json`).
- Code shown: `tab-bar.ts.txt` here = the whole of `src/screens/tab-bar.ts`, re-wrapped to <= 68 characters
  (checked token-for-token against the real file). 19 lines.
- Run: the REAL suite test `the cart tab shows how many items are in it` from tests/cart/order.spec.ts, via
  `--grep "cart tab"` (matches only that test). It does `auth.startSignedIn()`, `order.addFromMenu(menu.espresso)`,
  `order.addFromMenu(menu.masalaChai, 'Medium')`, then `expect(tabs.tab('cart')).toHaveText('Cart (2)')`.
- Facts: keyboard fix: docs/VERIFIED.md item 6 ("the next tab tap was lost"; `TabBar.open` hides an open keyboard).
  Settings test using `tabs.open('menu')`: tests/settings/settings.spec.ts "a new display name shows on the menu".
  `OrderFlow.openCart()` calls `this.tabs.open('cart')`.
- Rules named: S1, S2, T4 (no coordinates).
- Stills: `17-08/ios-menu.png`, `android-menu.png` (menu with the tab bar visible).

## TODO(verify)

- Terminal `pass` output is a placeholder: replace with the real output.
- Confirm `--grep "cart tab"` selects exactly one test (it should: only one title contains "cart tab").
