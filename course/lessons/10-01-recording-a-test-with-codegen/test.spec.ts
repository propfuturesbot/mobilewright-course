import { test, expect } from '@mobilewright/test';

test('orders a large latte', async ({ device, screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123');
  await screen.getByTestId('login-submit').tap();
  await screen.getByTestId('menu-item-5').tap();
  await screen.getByTestId('item-size-large').tap();
  await screen.getByTestId('item-add').tap();
  await expect(screen.getByTestId('item-added')).toBeVisible();
  await screen.getByTestId('tab-cart').tap();
  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$5.00');
});
