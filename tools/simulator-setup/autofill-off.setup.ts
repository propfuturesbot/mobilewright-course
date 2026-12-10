import { test, expect } from '@mobilewright/test';

/**
 * Turns off "AutoFill Passwords and Passkeys" on the iPhone simulator.
 *
 * Why: after any sign-in with a password field, iOS shows a "Save Password?" sheet.
 * While it is up, the app under test disappears from the accessibility tree, so
 * every following step fails with "no matching element". Turning AutoFill off stops
 * the sheet for every app on this simulator. (Tests that must run on devices you
 * cannot configure dismiss the sheet instead: see LoginScreen.dismissSavePassword.)
 */
test('turn off AutoFill Passwords on the iPhone simulator', async ({ screen }) => {
  // Settings rows are found by their visible names: this is Apple's app, not ours,
  // so there are no test IDs to use.
  await screen.getByText('General').first().tap();
  await screen.getByText('AutoFill & Passwords').first().tap();

  const autofill = screen.getByRole('switch', { name: 'AutoFill Passwords and Passkeys' }).first();
  // MW_AUTOFILL=on turns it back on, to demonstrate the sheet (or test the code that dismisses it).
  if (process.env.MW_AUTOFILL === 'on') {
    await autofill.check();
    await expect(autofill).toBeChecked();
  } else {
    await autofill.uncheck();
    await expect(autofill).not.toBeChecked();
  }
});
