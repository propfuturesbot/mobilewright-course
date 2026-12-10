# 16.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~60 s) + IDE segment (`video/lectures/16-02-code/spec.json`), file shown as
  `flat.spec.ts` (code: `test.spec.ts` here).
- This is test 1 of 5 in Section 16. All five lesson files (16.2, 16.3, 16.4, 16.5, 16.6) run the SAME scenario
  with the SAME test name: sign in through the form as Demo, open Latte (`menu-item-5`), choose Large, Add to cart,
  wait for "Added Large Latte to your cart", go back, open the Cart tab, assert the line `cart-line-name-5-large` =
  "Large Latte" and `cart-total` = "$5.00". Facts from `tests/cart/order.spec.ts` and `src/data/menu.ts`
  (latte $4.00, Large +$1.00).
- Start: sign-in screen, signed out, empty cart (the default after a restart).
- iPhone: the simulator must have AutoFill off (`npm run setup:ios-simulator`), or iOS's "Save Password?" sheet
  can cover the app after sign-in (docs/VERIFIED.md). A flat script has no guard for it; 16.4 and 16.6 do.
- Stills: `16-02/ios-login.png`, `android-login.png`, `ios-item.png`/`android-item.png` (Latte item screen, Large
  selected, "Added Large Latte to your cart" showing), `ios-cart.png`/`android-cart.png` (cart with one Large Latte,
  $5.00).
- Runs: `pass` (both phones). `count` and `framework` are terminal-only `grep` commands (read-only).
- No deliberate failure in this lecture.
- Line 11 (`menu-spinner` `toBeHidden()`), verified 2026-12-09: the menu shows a spinner for 0.7 s after the title.
  Without the wait, `scrollIntoViewIfNeeded` ran before any row existed, swiped in its default direction (up),
  and on the iPhone the list glided past the latte: "Element not scrolled into view after 10 swipes", 4 of 4 runs.
  Android passed (its tree reads are slower). With the wait, the latte is already on screen and nothing scrolls.
- `platform` fixture: `@mobilewright/test` types it as `'ios' | 'android' | undefined` (fixtures.d.ts).
  `screen.goBack()` is Android only, which is why the if exists (same as `ItemScreen.goBack()` in src).
- "Fourteen test IDs": count of ID strings in the file (login-email, login-password, login-submit, menu-title,
  menu-spinner, menu-item-5 x2, item-size-large, item-add, item-added, item-back, tab-cart, cart-line-name-5-large, cart-total).

## TODO(verify)

- `count` output: 37 when recorded on 2026-12-09 (32 at writing time; later lessons added more). The `run_count`
  narration says "Thirty-seven". Re-check it if lesson files are added before the final render.
- Terminal `pass` lines and timings are placeholders: replace with the real output.
