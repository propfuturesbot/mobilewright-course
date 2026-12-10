import { test, expect } from '@mobilewright/test';

test('signs in and opens a tea using roles and names',
  async ({ screen }) => {
    await screen.getByRole('textfield', { name: 'Email' })
      .fill('demo@brewstop.app');
    await screen.getByRole('textfield', { name: 'Password' })
      .fill('coffee123', { mask: true });
    await screen.getByRole('button', { name: 'Sign in' }).tap();

    await screen.getByRole('button', { name: 'Show Tea' }).tap();
    await expect(screen.getByTestId('menu-count'))
      .toHaveText('12 items');

    await screen.getByRole('button', { name: /^Earl Grey,/ }).tap();
    await expect(screen.getByTestId('item-name'))
      .toHaveText('Earl Grey');
  });

test('finds the remember-me switch by role', async ({ screen }) => {
  const rememberMe =
    screen.getByRole('switch', { name: 'Remember me' });
  await expect(rememberMe).not.toBeChecked();

  await rememberMe.check();
  await expect(rememberMe).toBeChecked();
});
