import { test, expect } from '@mobilewright/test';

// Pasted from what mobilewright-cli printed in 22.2
test('signs in with the demo account', async ({ screen }) => {
  await screen.getByTestId('login-email')
    .fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});
