import { test, expect } from '@mobilewright/test';

test.beforeEach(async ({ screen }) => {
  // Every test in this file starts on the sign-in form.
  await expect(screen.getByTestId('login-title')).toBeVisible();
});

test.afterEach(async ({ device, screen }) => {
  // Sign out, so "Remember me" can't leak into the next test.
  await device.openUrl('brewstop://settings');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const signOut = screen.getByTestId('settings-signout');
  await signOut.scrollIntoViewIfNeeded();
  const asked = screen.waitForEvent('dialog');
  await signOut.tap();
  await (await asked).accept();
  await expect(screen.getByTestId('login-title')).toBeVisible();
});

test('remember me keeps you signed in after a restart',
  async ({ device, app, screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-remember').check();
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();

  await device.terminateApp(app.bundleId);
  await device.launchApp(app.bundleId);
  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});

test('without remember me, a restart signs you out',
  async ({ device, app, screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();

  await device.terminateApp(app.bundleId);
  await device.launchApp(app.bundleId);
  await expect(screen.getByTestId('login-title')).toBeVisible();
});
