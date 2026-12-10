import { test, expect } from '@mobilewright/test';

test('signs in and sees the menu', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  // iPhone only: iOS may offer to save the password.
  const notNow = screen.getByRole('button', { name: 'Not Now' })
    .first();
  if (await notNow.isVisible({ timeout: 3_000 })) {
    await notNow.tap();
  }

  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});
