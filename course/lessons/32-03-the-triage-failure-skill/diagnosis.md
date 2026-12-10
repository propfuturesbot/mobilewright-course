1 failed, 1 distinct problem, most likely a test bug.

### cart.spec.ts › adds a small Espresso to the cart (android)

- **What failed:** the tap on `item-size-short`, after the
  Espresso screen opened.
- **Expected and actual:** the test waited for an element with
  test ID `item-size-short`; no matching element was found.
- **Class and confidence:** test bug, high. The view tree at
  the failure has `item-size-small`, `item-size-medium` and
  `item-size-large`, and no `item-size-short`.
- **Next step:** test owner. Change the ID to
  `item-size-small`, the one the app has.

Could not determine: whether the ID was changed on purpose.
There was no pull request diff to compare against.
