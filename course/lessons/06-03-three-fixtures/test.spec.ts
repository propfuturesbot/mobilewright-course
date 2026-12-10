import { test, expect } from '@mobilewright/test';

test('screen: signs in by touching the app', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});

test('device and app: Brew Stop is the app in front',
  async ({ device, app }) => {
    const foreground = await device.getForegroundApp();
    expect(foreground.bundleId).toBe(app.bundleId);
  });

test('every test starts with a freshly launched app',
  async ({ screen }) => {
    await expect(screen.getByTestId('login-screen')).toBeVisible();
    await expect(screen.getByTestId('login-submit')).toBeDisabled();
  });
