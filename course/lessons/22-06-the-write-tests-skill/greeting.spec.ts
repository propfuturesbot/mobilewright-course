import { test, expect } from '@mobilewright/test';

const email = process.env.BREWSTOP_EMAIL!;
const password = process.env.BREWSTOP_PASSWORD!;

test('signing in shows the menu greeting', async ({ screen }) => {
  await screen.getByTestId('login-email').fill(email);
  await screen.getByTestId('login-password')
    .fill(password, { mask: true });
  await screen.getByTestId('login-submit').tap();

  await expect(screen.getByTestId('menu-screen')).toBeVisible();
  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});
