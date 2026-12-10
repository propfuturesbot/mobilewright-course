## What this changes

Automates ORD-007: clearing the cart empties it after
confirmation.

- tests/cart/order.spec.ts: one new @regression test,
  "clearing the cart empties it after confirmation".
- docs/scenarios/ordering.md: ORD-007 is now Automated.

It reuses order.startWithCart and cartScreen.clearAnd.
No new getters, flows or data.

## Evidence

- `npm run check` passes.
- `--repeat-each=3` on the iPhone simulator and the
  Android emulator: 6 of 6 passed.
- `npm run test:smoke`: no smoke test broke.
- `/review-test`: nothing to fix.

## For the reviewer

- The test checks the dialog's message, not its title,
  like its neighbours: Android reports alert titles as
  empty (docs/VERIFIED.md, known issue 1). ORD-007's
  Expected still names the title "Clear cart?". Shall I
  reword it in this pull request?

## Checklist

- [x] `npm run check` passes (types, framework rules,
  lesson format)
- [x] Each new or changed test passed 3 times in a row
  on a local phone
- [x] Each new test has a tag: `@smoke` or `@regression`
- [x] New locators are in a screen object and use test IDs
- [x] No fixed waits, no coordinates, no account details
  in test files
- [x] If an agent wrote this: a person read every line
  and ran it
