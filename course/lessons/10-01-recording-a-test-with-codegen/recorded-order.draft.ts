import { test, expect } from '@mobilewright/test';

test('test', async ({ device, screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123');
  await screen.getByTestId('login-submit').tap();
  await screen.getByTestId('menu-item-5').tap();
  await screen.getByRole('text', { name: 'Large' }).nth(0).tap();
  await screen.getByTestId('item-add').tap();
  await screen.getByTestId('tab-cart').tap();
});
