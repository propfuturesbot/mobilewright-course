import { test, expect } from '@mobilewright/test';

test('waits for sign-in without a sleep', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('login-spinner')).toBeHidden();
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('40 items');
});

test('gives one slow step more time, and only that step',
  async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  await expect(screen.getByTestId('menu-count'))
    .toHaveText('40 items', { timeout: 10_000 });
});
