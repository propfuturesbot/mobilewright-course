# Gaps: P1 and P2 scenarios with no test

Checked against `npx mobilewright test --list` and `docs/VERIFIED.md`.

## No test yet

| ID | Title | Priority |
| --- | --- | --- |
| SIGN-006 | An unknown email shows the same error as a wrong password | P2 |
| SIGN-007 | "Remember me" keeps the customer signed in after a restart | P2 |
| ORD-007 | Clearing the cart empties it after confirmation | P2 |
| ORD-010 | Adding the same drink and size twice raises the quantity | P2 |
| ORD-013 | Signing out empties the cart | P2 |

No P1 scenario is without a test.

## Where the catalog disagrees with itself

- ORD-009: "Automated by" is "—", but "Status" names the test
  `tests/cart/order.spec.ts` › the same drink in two sizes makes two lines.
  That test exists.

## Where the catalog is out of date

- ORD-001, ORD-004: "Status" says the confirmation dialog is not yet verified on a
  device. `docs/VERIFIED.md` lists both tests as pass on Android and iOS.
- ORD-005: "Status" says reading the tab's text on Android is not yet verified.
  `docs/VERIFIED.md`: pass on Android and iOS.
- ORD-009: "Status" says not yet verified on a device. `docs/VERIFIED.md`: pass on
  Android; failed once on iOS (known issue, not yet reproduced).
