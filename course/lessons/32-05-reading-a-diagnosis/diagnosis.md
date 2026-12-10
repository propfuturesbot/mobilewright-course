3 failed, 3 distinct problems. Two test bugs, one environment
problem.

### total.spec.ts › adds a small Espresso to the cart (android)

- **What failed:** the cart total check, the last step.
- **Expected and actual:** expected "$3.50", received "$3.00".
- **Class and confidence:** test bug, medium. The app shows
  $3.00, and docs/scenarios/ordering.md lists the Espresso at
  $3.00. Without a diff I can't rule out a planned price change.
- **Next step:** test owner. Expect "$3.00", or ask the app team
  whether the price is meant to change.

### quick.spec.ts › signs in and sees the menu (android)

- **What failed:** the whole test: "Test timeout of 3000ms
  exceeded" while filling the email.
- **Expected and actual:** no assertion failed. It ran out of
  time.
- **Class and confidence:** test bug, high. The test sets
  `test.setTimeout(3_000)`; the suite allows 60 seconds.
- **Next step:** test owner. Remove the line.

### old-app.spec.ts › signs in and sees the menu (android)

- **What failed:** the app launch, before the first step.
- **Expected and actual:** `com.mwcourse.brewstop.old` could
  not be launched.
- **Class and confidence:** environment, medium. The app failed
  to launch. The test also sets that bundle ID itself, so check
  that line before the device.
- **Next step:** test owner first: remove the `test.use` line.

Could not determine: whether any of these came from a change in
the app. There was no pull request diff.
