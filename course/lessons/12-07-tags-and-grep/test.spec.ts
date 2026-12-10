import { test, expect } from '@mobilewright/test';

test('a customer signs in and sees the menu',
  { tag: '@smoke' },
  async ({ screen }) => {
    await screen.getByTestId('login-email')
      .fill('demo@brewstop.app');
    await screen.getByTestId('login-password')
      .fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();
    await expect(screen.getByTestId('menu-title')).toBeVisible();
  });

test('a wrong password shows an error',
  { tag: '@regression' },
  async ({ screen }) => {
    await screen.getByTestId('login-email')
      .fill('demo@brewstop.app');
    await screen.getByTestId('login-password')
      .fill('not-my-password', { mask: true });
    await screen.getByTestId('login-submit').tap();
    await expect(screen.getByTestId('login-error'))
      .toHaveText('Wrong email or password');
  });

test('a locked account cannot sign in',
  { tag: ['@regression', '@auth'] },
  async ({ screen }) => {
    await screen.getByTestId('login-email')
      .fill('locked@brewstop.app');
    await screen.getByTestId('login-password')
      .fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();
    await expect(screen.getByTestId('login-error'))
      .toHaveText('This account is locked');
  });
