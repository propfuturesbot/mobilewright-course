import { test, expect } from '@mobilewright/test';

const email = process.env.BREWSTOP_EMAIL!;
const password = process.env.BREWSTOP_PASSWORD!;

test.describe('Brew Stop smoke', () => {
  test.beforeEach(async ({ screen }) => {
    await screen.getByTestId('login-email').fill(email);
  });

  test('signs in and sees the menu', async ({ screen }) => {
    await screen.getByTestId('login-password')
      .fill(password, { mask: true });
    await screen.getByTestId('login-submit').tap();
    await expect(screen.getByTestId('menu-title'))
      .toHaveText('Hi Demo, what would you like?');
  });

  test('a wrong password shows an error', async ({ screen }) => {
    await screen.getByTestId('login-password')
      .fill('not-the-password', { mask: true });
    await screen.getByTestId('login-submit').tap();
    await expect(screen.getByTestId('login-error'))
      .toHaveText('Wrong email or password');
  });

  test('search narrows the menu', async ({ screen }) => {
    await screen.getByTestId('login-password')
      .fill(password, { mask: true });
    await screen.getByTestId('login-submit').tap();
    await screen.getByTestId('menu-search').fill('latte');
    await expect(screen.getByTestId('menu-count'))
      .toHaveText('6 items');
  });
});
