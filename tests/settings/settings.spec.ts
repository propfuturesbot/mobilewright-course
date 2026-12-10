import { test, expect, links, users } from '../../src/fixtures';

test.describe('Settings', () => {
  test.beforeEach(async ({ navigator, settingsScreen }) => {
    await navigator.open(links.settings);
    await settingsScreen.expectLoaded();
  });

  test('shows who is signed in', { tag: ['@smoke'] }, async ({ settingsScreen }) => {
    await expect(settingsScreen.signedInAs).toHaveText(`Signed in as ${users.standard.email}`);
  });

  test('a new display name shows on the menu', { tag: ['@regression'] }, async ({ settingsScreen, tabs, menuScreen }) => {
    await settingsScreen.rename('Asha');
    await expect(settingsScreen.savedMessage).toHaveText('Name saved');

    await tabs.open('menu');
    await expect(menuScreen.title).toHaveText('Hi Asha, what would you like?');
  });

  test('switches turn on and off', { tag: ['@regression'] }, async ({ settingsScreen }) => {
    await expect(settingsScreen.orderUpdates).toBeChecked();
    await expect(settingsScreen.marketingEmails).not.toBeChecked();

    await settingsScreen.marketingEmails.check();
    await settingsScreen.orderUpdates.uncheck();

    await expect(settingsScreen.marketingEmails).toBeChecked();
    await expect(settingsScreen.orderUpdates).not.toBeChecked();
  });

  test('signing out returns to the sign-in form', { tag: ['@regression'] }, async ({ settingsScreen, loginScreen }) => {
    const dialog = await settingsScreen.signOutAnd('accept');

    // Assert the message, not the title: Android reports this alert's title as empty.
    expect(dialog.message).toBe('You will need to sign in again.');
    await loginScreen.expectLoaded();
  });

  test('cancelling sign-out stays signed in', { tag: ['@regression'] }, async ({ settingsScreen }) => {
    await settingsScreen.signOutAnd('dismiss');

    await expect(settingsScreen.signedInAs).toBeVisible();
  });
});
