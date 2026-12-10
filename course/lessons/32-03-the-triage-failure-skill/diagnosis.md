# Diagnosis: cart.spec.ts on Android

1 test failed, 1 distinct problem: a test bug, a wrong test ID
(`item-size-short`; the app's ID is `item-size-small`).

## Problem 1: the test taps a size button that does not exist

**What failed:** "adds a small Espresso to the cart", project
android (Pixel_8_API_36 emulator, Android 16), line 10:
`screen.getByTestId('item-size-short').tap()`.

**Expected and actual:** the test expected an element with test
ID `item-size-short`. The report says:
`LocatorError: Locator: no matching element found after 5000ms`.

**Class and confidence:** test bug, high.

- Steps 1-9 passed: sign-in worked and `menu-item-1` opened the
  item screen. The failure screenshot shows the Espresso screen
  loaded, with sizes Small, Medium and Large, Small selected,
  $3.00 and "Add to cart". No spinner, no dialog.
- The app builds the ID as `item-size-${s.toLowerCase()}` from
  Small, Medium, Large (`demo-app/src/screens/ItemScreen.tsx:29`),
  so the IDs are `item-size-small`, `-medium`, `-large`.
  `item-size-short` is not one of them.
- The screen object builds the same IDs
  (`src/screens/item.screen.ts:13`). The test did not use it.

Not an app bug: the element is there with the right label.
Not flaky or environment: the device ran, the app launched, and
the screen was fully loaded when the step timed out.

**Next step:** test owner. Smallest fix: change line 10 to
`item-size-small`. Better, rewrite the test inside the framework,
because it breaks several rules and that is how the wrong ID got
in:

- import `test` from `src/fixtures`, not `@mobilewright/test`;
- start signed in with a deep link (`auth.startSignedIn()` or
  `order.startWithCart([...])`), not the sign-in form;
- use the item screen object (`itemScreen.choose('Small')`)
  instead of `screen.getByTestId`;
- take the account from `users.<role>` and the price from
  `menu` / `priceOf`, not `'coffee123'` and `'$3.00'`;
- add a tag, `@smoke` or `@regression`.

Do not raise the 5000ms timeout: waiting longer cannot find an
element that does not exist.

## What I could not determine

- The view tree attachment was not on disk (the report's data
  folder holds only the screenshot and error-context.md), so the
  missing ID is confirmed from the app source and screenshot,
  not from the tree.
- Whether the last steps pass: the run stopped at line 10, so
  `item-add`, `tab-cart` and the `$3.00` cart total are untested.
- iOS: this run was Android only. The ID is the same on both
  phones, so expect the same failure on iOS.
- No diff or retry data, so no history to compare against.
