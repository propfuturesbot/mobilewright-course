# Review: clear-cart.spec.ts (ORD-007)

File: `course/lessons/27-03-write-the-test-in-the-house-style/clear-cart.spec.ts`
Scenario: ORD-007 in `docs/scenarios/ordering.md`
Reviewed: 2026-12-10, with `/review-test`. The file is already on main, so there was no diff; this review reads the file itself.

## 1. Machine checks

`npm run check` passes: types, "29 files follow the framework rules", "254 lesson(s) follow the format".

**One gap:** `tools/check-framework.mjs` scans only `src/` and `tests/`, so the framework rules
were **not** run on this file (it lives in `course/lessons/`). Only the type check covered it.
I checked the rules by hand instead:

| Rule | Result |
|---|---|
| T1 imports only from `src/fixtures` | OK (`../../../src/fixtures`) |
| T2 no `screen.getBy…` in the test | OK |
| T3 no fixed waits | OK |
| T7 no `new …Screen` / `new …Flow` | OK |
| T8 has a tag | OK (`@regression`) |
| Data from `menu`, not literals | OK (`menu.espresso`, `menu.butterCroissant`) |
| No `expect` in screens or flows | OK (`CartScreen.clearAnd` and `answerDialog` only return what the dialog said) |

## 2. On a phone

`npx mobilewright test <file> --repeat-each=3`, run on both phones: **6 passed (24.4 s)**
(iPhone 18 Pro simulator, Pixel 8 API 36 emulator). With two items in the cart, "Clear cart" was
reachable on both phones without scrolling.

## 3. Findings

### Must fix

**1. ORD-007 asks for the title "Clear cart?", but the test checks the message instead.**
`clear-cart.spec.ts:17` and `docs/scenarios/ordering.md` (ORD-007, Expected).

- What's wrong: the scenario's Expected says "The confirmation is titled 'Clear cart?'". The test
  checks `dialog.message` (`'This removes every item.'`) and never checks the title. The reason is
  sound: on Android, `dialog.title()` returns `""` for a React Native `Alert` (`docs/VERIFIED.md`,
  known issue 1). `tests/cart/order.spec.ts:17` uses the same workaround. But once ORD-007 is
  marked as automated, the catalog will claim that something was verified when it wasn't.
- Example of a wrong result: someone renames the alert title to "Empty cart?". The test still
  passes on both phones, and the catalog still says ORD-007 covers the title.
- Fix: update ORD-007, not the test. Change Expected to "The confirmation says 'This removes every
  item.'", or add a note that the title can't be read on Android. In the same change, set
  "Automated by" to this file's test and Status to Automated. Right now both say it isn't
  automated. If the title really matters, it can only be checked on iOS, and that platform branch
  belongs in a screen object or helper, not in this test.

### Consider

**2. The test doesn't check the starting state before clearing.** `clear-cart.spec.ts:8-13`.
`startWithCart` only waits for `cart-title`, which an empty cart shows too. The test still can't
pass by accident: an empty cart has no `cart-clear` button, so the tap would fail. But if the deep
link ever stopped adding items, the failure would be a tap timeout on "Clear cart" rather than a
clear "the cart has no items" message. Adding
`await expect(cartScreen.total).toHaveText(money(menu.espresso.price + menu.butterCroissant.price));`
before clearing would give a clearer failure and would show that the scenario's precondition (two
different items) was met. This is optional: `tests/cart/order.spec.ts` "taking the last one out" also
skips this check.

**3. The assertions use exact copy.** Lines 17 and 18 compare against `'This removes every item.'`
and `'Your cart is empty'`. If someone rewrites that text, the test fails even though the
feature still works. This matches the house style (`tests/cart/order.spec.ts:38` uses the same
empty-cart text), so leave it. Change it only if the team decides to move UI copy into `src/data`.

**4. Nothing checks this file's framework rules.** See section 1. If lesson specs are meant to model
the house style, consider adding `course/lessons/**/*.spec.ts` to the files that
`check-framework.mjs` scans. That way, `npm run check` would catch a lesson spec that imports a
screen directly or has no tag.

### Checked and fine

- **Does the test check what its name says?** Yes. It confirms the dialog, then asserts the
  empty-cart message, which the app shows only when `lines.length === 0`.
- **Could it pass while the feature is broken?** I found no such case. If clearing removed only
  one line, the empty message wouldn't appear. If the cart cleared without asking first,
  `waitForEvent('dialog')` would time out.
- **Is everything in the right layer?** The dialog handling is in `CartScreen.clearAnd` and
  `answerDialog`. There's no platform branch in the test.
- **Is the starting state set up the cheap way?** Yes. The deep link puts the items in the cart,
  and the app signs in the demo user on its own (`demo-app/App.tsx`, deep-link comment).
- **Is the tag right?** `@regression` is correct for a P2 scenario that doesn't stop the app from working.
- **Secrets:** nothing is typed.

## Verdict

The test itself is correct and stable (6 of 6 runs passed). Before calling ORD-007 automated, fix
the catalog entry (finding 1). That fix goes in `docs/scenarios/ordering.md`, not in the spec.
