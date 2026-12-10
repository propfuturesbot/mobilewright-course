import { test, expect } from '@mobilewright/test';

test.describe('Sign in', () => {
  test.beforeEach(async ({ screen }) => {
    await screen.getByTestId('login-email')
      .fill('demo@brewstop.app');
  });

  test('signs in with the right password', async ({ screen }) => {
    await screen.getByTestId('login-password')
      .fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();
    await expect(screen.getByTestId('menu-title'))
      .toHaveText('Hi Demo, what would you like?');
  });

  test('shows an error for a wrong password',
    async ({ screen }) => {
      await screen.getByTestId('login-password')
        .fill('not-my-password', { mask: true });
      await screen.getByTestId('login-submit').tap();
      await expect(screen.getByTestId('login-error'))
        .toHaveText('Wrong email or password');
    });
});
