import { test, expect } from '@mobilewright/test';

test('adds a small Espresso to the cart', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  await screen.getByTestId('menu-item-1').tap();
  await screen.getByTestId('item-size-small').tap();
  await screen.getByTestId('item-add').tap();

  await screen.getByTestId('tab-cart').tap();
  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$3.00');
});
