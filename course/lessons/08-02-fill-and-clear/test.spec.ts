import { test, expect } from '@mobilewright/test';

test('fill replaces text, clear empties a field',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const email = screen.getByTestId('login-email');
  const password = screen.getByTestId('login-password');
  const signIn = screen.getByTestId('login-submit');

  await email.fill('someone@example.com');
  await email.fill('demo@brewstop.app');
  await expect(email).toHaveValue('demo@brewstop.app');

  await password.fill('coffee123', { mask: true });
  await expect(signIn).toBeEnabled();

  await email.clear();
  await expect(email).toBeEmpty();
  await expect(signIn).toBeDisabled();

  await email.fill('demo@brewstop.app');
  await signIn.tap();
  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});
