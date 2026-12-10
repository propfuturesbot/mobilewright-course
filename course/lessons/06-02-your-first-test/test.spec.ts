import { test, expect } from '@mobilewright/test';

test('signs in and sees the menu', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});
