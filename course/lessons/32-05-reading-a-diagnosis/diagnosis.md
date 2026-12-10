# Diagnosis: 32-05 lesson specs on Android

3 failed, 3 distinct problems, all three test bugs: a wrong price,
a 3-second test budget, and a bundle ID that no build uses.

Run: project android, Pixel_8_API_36 emulator, Android 16,
mobilecli driver, no retries. No pull request and no diff.

## Problem 1: the test expects the wrong Espresso price

**What failed:** total.spec.ts › "adds a small Espresso to the
cart", android, line 14, the last step:
`expect(screen.getByTestId('cart-total')).toHaveText('$3.50')`.

**Expected and actual:** the report says
`Expected element to have text "$3.50", but got "$3.00"`.

**Class and confidence:** test bug, high.

- Every earlier step passed. The failure screenshot shows "Your
  cart" with one line, "Small Espresso $3.00", quantity 1, and
  "Total $3.00". No spinner, no dialog.
- $3.00 is the right price everywhere it is written down: the
  app (`demo-app/src/data.ts:44`, coffee base price 3.0, and
  `SIZE_EXTRA.Small = 0` at line 62), the framework's data
  (`src/data/menu.ts:6` and `:14`), and the scenario catalog
  (`docs/scenarios/ordering.md:5`, "Espresso $3.00").
- The line price and the total agree, so the cart sums
  correctly. $3.50 is the Medium price, not the Small one.

**Next step:** test owner. Smallest fix: expect `'$3.00'`.
Better: take it from the data, `priceOf(menu.espresso, 'Small')`,
so a price change is made in one place, not in literals.

## Problem 2: a 3-second budget for a test that needs more

**What failed:** quick.spec.ts › "signs in and sees the menu",
android, while waiting for `menu-title` after `login-submit`.

**Expected and actual:** no assertion failed. The report says
`Test timeout of 3000ms exceeded.` (test time 3.206s).

**Class and confidence:** test bug, high.

- Line 4 sets `test.setTimeout(3_000)`. The suite allows 60s
  (`mobilewright.config.ts`, `timeout: 60_000`). The 3 seconds
  must cover app launch, two fills, the tap and the menu.
- The failure screenshot shows the sign-in form filled in (email
  and masked password) and the sign-in spinner. The app was
  working, not stuck: it waits 900ms on purpose before signing
  in (`demo-app/src/screens/LoginScreen.tsx:30`).
- The same steps in old-app.spec.ts have no such limit; the
  sign-in form itself is not the problem.

The spinner looks like a flaky sign, but the cause is the
budget the test gave itself, so it will fail on most runs.

**Next step:** test owner. Remove line 4. This is the one case
where the fix is a longer time limit, and only because the test
cut the suite's own limit; do not add a retry.

## Problem 3: the test points at an app that is not installed

**What failed:** old-app.spec.ts › "signs in and sees the menu",
android, before the first step (test time 0.001s).

**Expected and actual:** the report says
`RpcError: failed to terminate app on device Pixel_8_API_36:`
`com.mwcourse.brewstop.old not installed`.

**Class and confidence:** test bug, high. It looks like an
environment problem (the app could not launch), but:

- Line 3 sets `test.use({ bundleId: 'com.mwcourse.brewstop.old' })`.
  That ID appears nowhere else in the repository. The suite's
  app is `com.mwcourse.brewstop` (`src/config/env.ts:28`).
- The other two tests ran on the same emulator with the normal
  ID, so the device and driver were fine.

**Next step:** test owner. Remove line 3. If the team really
wants to test an older build, it needs its own ID set through
`APP_BUNDLE_ID` in `src/config`, and that build installed first.

## For all three tests

They bypass the framework, which is how these mistakes got in:
they import from `@mobilewright/test` instead of `src/fixtures`,
call `screen.getByTestId` instead of screen objects, sign in
through the form instead of `auth.startSignedIn()`, type the
account and price as literals instead of `users.<role>` and
`priceOf`, and have no `@smoke` or `@regression` tag.
`npm run check` would not catch this, because the checker skips
`course/lessons`.

## What I could not determine

- The view tree was not on disk. The report's data folder has
  only two screenshots and two error-context.md files; old-app
  has neither. The findings rest on the error text,
  screenshots and source.
- Which line quick.spec.ts was on when time ran out. Its
  error-context.md has no source or step; the screenshot puts it
  after `login-submit`, waiting for the menu.
- Whether the device has a `com.mwcourse.brewstop.old` package.
  I ran no commands; the error says it does not.
- iOS: this run was Android only. All three causes are in the
  test code, so expect the same failures on the iPhone.
- History: no diff and no retries, so I cannot rule out a
  planned price change, though nothing in the repo suggests one.
