import { test, expect } from '@mobilewright/test';

test('the sign-in button and the switches are in the right state',
  async ({ screen }) => {
  const signIn = screen.getByTestId('login-submit');
  await expect(signIn).toBeVisible();
  await expect(signIn).toBeDisabled();

  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await expect(signIn).toBeDisabled();
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await expect(signIn).toBeEnabled();

  await signIn.tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('login-screen')).toBeHidden();

  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-order-updates'))
    .toBeChecked();

  await screen.getByTestId('settings-marketing').tap();
  await expect(screen.getByTestId('settings-marketing'))
    .toBeChecked();
});
