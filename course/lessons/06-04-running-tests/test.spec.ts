import { test, expect } from '@mobilewright/test';

test('shows the sign-in screen', async ({ screen }) => {
  await expect(screen.getByTestId('login-title'))
    .toHaveText('Sign in to Brew Stop');
});

test('signs in and sees the menu', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});

test('shows an error for a wrong password', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('not-my-password', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('login-error'))
    .toHaveText('Wrong email or password');
});
