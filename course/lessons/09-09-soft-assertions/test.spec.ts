import { test, expect } from '@mobilewright/test';

test('the settings screen shows the right defaults',
  async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-title'))
    .toHaveText('Settings');

  await expect.soft(screen.getByTestId('settings-email'))
    .toHaveText('Signed in as demo@brewstop.app');
  await expect.soft(
    screen.getByTestId('settings-save'),
    'Save is off until the name changes',
  ).toBeDisabled();
  await expect.soft(
    screen.getByTestId('settings-order-updates'),
    'Order updates start on',
  ).toBeChecked();
  await expect.soft(
    screen.getByTestId('settings-marketing'),
    'Marketing emails start off',
  ).not.toBeChecked();
});
