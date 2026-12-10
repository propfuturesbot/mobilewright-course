import { test, expect } from '@mobilewright/test';

test('shows an error for a wrong password', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('not-my-password', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('login-error'))
    .toHaveText('Wrong email or password');
});
