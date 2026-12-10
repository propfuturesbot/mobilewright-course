# Glossary and unwritten rules

## Words a newcomer will meet

- Screen object: one class per app screen, its locators
  and single actions. (src/screens/login.screen.ts)
- Loaded marker: the test ID that is on screen exactly
  when the screen is ready. (src/screens/base.screen.ts)
- Flow: a task that crosses screens, like "start with
  these drinks in the cart". (src/flows/order.flow.ts)
- Fixture: something a test asks for by name, like
  cartScreen. (src/fixtures/index.ts)
- Project: one platform's run of the suite, ios or
  android. (src/config/targets.ts)
- Target: where the phones are, local or a cloud.
  (src/config/env.ts, MW_TARGET)
- Deep link: a brewstop:// address that opens a screen in
  a known state. (src/utils/deeplinks.ts)
- Navigator: opens deep links, and answers iOS's "Open in
  Brew Stop?" prompt. (src/utils/navigator.ts)
- @smoke, @regression: the two tags. @smoke runs on every
  pull request. (docs/BEST-PRACTICES.md, section 8)
- Shard: one slice of the suite, on one CI machine.
  (.github/workflows/nightly.yml)
- Rule id: T1 to T8, S1, S2, F1, C1 to C3. The checker's
  names for its rules. (tools/check-framework.mjs)
- framework-allow: a comment that marks one reviewed
  exception to a rule. (tools/check-framework.mjs)

## Unwritten rules (in the code, in no rules doc)

- A screen action that opens a dialog is called
  <verb>And(answer) and returns what the dialog said:
  placeOrderAnd, clearAnd, signOutAnd.
  (src/screens/cart.screen.ts, settings.screen.ts)
- Tests check dialog.message, never dialog.title, with the
  same comment: Android reports the title as empty.
  (tests/settings/settings.spec.ts:35)
- Each spec file has one test.describe, named after the
  feature: 'Ordering', 'Settings'. (tests/*)
- Prices and accounts come from data. Words on screen are
  literals: 'Your cart is empty'. (order.spec.ts:38)
- A workaround gets a comment that names the platform and
  the reason. (src/screens/tab-bar.ts, settings.screen.ts)
