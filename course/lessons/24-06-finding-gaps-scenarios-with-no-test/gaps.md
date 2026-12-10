# Gaps: P1 and P2 scenarios with no test

Checked on 2026-12-10 against `docs/scenarios/*.md`, `npx mobilewright test --list ./tests`
(62 tests in 8 files, the same 31 on `ios` and `android`) and `docs/VERIFIED.md`.

## No test yet

| ID | Title | Priority | Notes for whoever writes it |
| --- | --- | --- | --- |
| SIGN-006 | An unknown email shows the same error as a wrong password | P2 | `users.unknown` already exists. |
| SIGN-007 | "Remember me" keeps the customer signed in after a restart | P2 | `LoginScreen.rememberMe` exists. Must sign out afterwards (see Status). |
| ORD-007 | Clearing the cart empties it after confirmation | P2 | `CartScreen.clearAnd` exists. Lesson 27.3's `clear-cart.spec.ts` is outside `./tests`, so it does not count. Expected checks the dialog title, which Android reports as empty (VERIFIED issue 1). |
| ORD-010 | Adding the same drink and size twice raises the quantity | P2 | |
| ORD-013 | Signing out empties the cart | P2 | `settings › signing out returns to the sign-in form` signs out but never looks at the cart, so it does not cover this. |

No P1 scenario is without a test: SIGN-001, ORD-001 and ORD-006 each have one, tagged `@smoke`.

Every "Automated by" that names a test points at a test that exists on both phones. Every P1 test is
`@smoke` and every P2 test is `@regression`.

## Where the catalog disagrees with itself

- **ORD-009:** "Automated by" is "—", but "Status" names the test
  `tests/cart/order.spec.ts` › the same drink in two sizes makes two lines. That test exists. A grep for
  "Automated by" would call ORD-009 a gap; it is not one.
- **ORD-006:** `ordering.md` says its feature folder is `tests/cart/`, but ORD-006's test is
  `tests/navigation/deep-links.spec.ts`.
- **Feature field:** the README says "Feature" is "the feature folder under `tests/`", but every scenario
  writes a name instead ("Ordering", "Sign in", "First launch"), not `cart` or `auth`.

## Where the catalog is out of date

- **ORD-001, ORD-004:** "Status" says the confirmation dialog is not yet verified on a device.
  `docs/VERIFIED.md`: both pass on Android and iOS.
- **ORD-005:** "Status" says reading the tab's text on Android is not yet verified.
  `docs/VERIFIED.md`: pass on Android and iOS.
- **ORD-009:** "Status" says not yet verified on a device. `docs/VERIFIED.md`: pass on Android; iOS
  "fail (once)", and that failure was explained and fixed in `MenuScreen` (VERIFIED issue 12).

## Where a test checks less than the scenario expects

- **ORD-001:** Expected says the confirmation "is titled 'Place order?'". The test checks the message
  ("Your total is $5.00.") instead, because Android reports the title as empty. The Expected line should
  say what the test can check.
- **ORD-009:** Expected gives line prices ($4.00 and $5.00). The test checks the two line names and the
  $9.00 total, not the line prices.

## Also found (outside this question)

- `docs/VERIFIED.md` disagrees with itself on ORD-009's test: the table still says iOS "fail (once, see
  Known issues)", while issue 12 says the cause was found and fixed. Someone should rerun it on iOS and
  update the table.
- 12 of the 31 tests have no scenario in the catalog: `menu`, `settings`, `help`, `stores`, and two of
  the three deep-link tests. There is no catalog file for those features yet.
