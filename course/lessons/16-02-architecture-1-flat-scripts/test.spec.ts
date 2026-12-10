import { test, expect } from '@mobilewright/test';

test('signs in and adds a large latte to the cart',
  async ({ screen, platform }) => {
  // Sign in
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('menu-spinner')).toBeHidden();

  // Add a large latte
  await screen.getByTestId('menu-item-5').scrollIntoViewIfNeeded();
  await screen.getByTestId('menu-item-5').tap();
  await screen.getByTestId('item-size-large').tap();
  await screen.getByTestId('item-add').tap();
  await expect(screen.getByTestId('item-added'))
    .toHaveText('Added Large Latte to your cart');
  if (platform === 'android') await screen.goBack();
  else await screen.getByTestId('item-back').tap();

  // Check the cart
  await screen.getByTestId('tab-cart').tap();
  await expect(screen.getByTestId('cart-line-name-5-large'))
    .toHaveText('Large Latte');
  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$5.00');
});
