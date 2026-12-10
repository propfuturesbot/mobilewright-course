# 2.4 notes for the recording lane

- **Start screen:** both phones on the Brew Stop sign-in screen, fields empty, Sign in button disabled (greyed).
  If the first-launch welcome banner is up, dismiss it before recording the stills (it does not affect the test).
- **Stills:** `02-04/ios-login.png`, `02-04/android-login.png` (empty form), `02-04/ios-filled.png`,
  `02-04/android-filled.png` (both fields filled, button enabled).
- **Deliberate failure:** the `edit` step changes `name: 'Sign in'` to `name: 'Sign In'` on line 9. The run fails at line 12
  (`expect(byRole).toBeDisabled()`) because no button with that exact name is in the tree. Expect it to wait for the full
  expect timeout before failing.
- **APIs used** (all already in verified lessons/tests): `getByTestId`, `getByRole('button', { name })` (lesson 7.3),
  `toBeVisible`, `toBeDisabled`, `toBeEnabled` (tests/auth/login.spec.ts "the button stays off until both fields are filled"),
  `fill(..., { mask: true })`.

## TODO(verify)

- The comment on lines 3-5 (and opener scene 4) says both phones report the label "Sign in" for `login-submit`.
  Expected from the code (`demo-app/src/ui.tsx` sets `accessibilityLabel={title}`, which React Native maps to the
  accessibility label on iOS and the content description on Android), but confirm the role and label in
  `npx mobilewright inspect` on both phones. Note: COURSE.md's section 2 example says Android `text="Sign in"`;
  the code suggests it is the content description (label), so the comment says "label" on both rows.
- That `getByRole('button', { name: 'Sign In' })` (wrong capital) finds nothing on BOTH phones (lesson 7.3's script
  claims exact, case-sensitive names). Replace the `fail` terminal with the real output.
- The real `pass`/`fail` terminal lines (timings, exact error wording) replace the placeholders after recording.
