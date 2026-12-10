import { test, expect } from '@mobilewright/test';

test('the error shows only after a wrong password',
  async ({ screen }) => {
  const error = screen.getByTestId('login-error');
  await expect(screen.getByTestId('login-title')).toBeVisible();
  await expect(error).toBeHidden();

  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('not-my-password', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(error).toHaveText('Wrong email or password');

  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(error).not.toBeVisible();
});
