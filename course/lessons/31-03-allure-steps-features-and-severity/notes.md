# 31.3 notes for the recording lane

- Type: demo. Opener (~75 s) + IDE segment `31-03-code`, file `cart.spec.ts` (real spec, type-checks with
  `npx tsc --noEmit -p .` on 2026-12-09; matched by `course/lessons/**/*.spec.ts`).
- Same flow as lesson 01-02 (verified IDs: login-*, menu-item-1, item-size-small, item-add, tab-cart, cart-total), plus
  `item-added` (demo-app testID; the "wait for the result before leaving" rule, docs/VERIFIED.md issue 4).
- Allure API from `allure-js-commons` 3.16.0 `facade.d.ts`: `feature`, `story`, `severity`; `Severity.CRITICAL`
  ("critical"); five levels blocker/critical/normal/minor/trivial (`model.d.ts`).
- Runs: `pass` = `rm -rf allure-results && ALLURE=1 npx mobilewright test {spec}` both phones (shown without the rm).
  `report` MANUAL: generate + open, two stills.
- Needs Java + Allure CLI (see 31.2 notes).

## TODO(verify)

- That `allure.feature/story/severity` work inside a `@mobilewright/test` test (they go through Playwright's
  `test.info()`); if the labels don't show in Behaviors, stop and tell the writer.
- `test.step` titles show as Allure steps, with the actions inside (the `report_steps` narration).
- Run it once alone on both phones before recording: this exact file has not run on a device.

## Recorded 2026-12-10

- Labels work: Behaviors shows Ordering > Add a drink to the cart > 2 results (android, ios); Severity: critical;
  the three test.step titles appear as Allure steps (Add a small Espresso: 3 taps + toBeVisible). 2 passed.
