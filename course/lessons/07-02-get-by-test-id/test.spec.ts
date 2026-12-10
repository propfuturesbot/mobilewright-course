import { test, expect } from '@mobilewright/test';

test('orders a large chai using only test IDs',
  async ({ screen }) => {
    await screen.getByTestId('login-email')
      .fill('demo@brewstop.app');
    await screen.getByTestId('login-password')
      .fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();

    await screen.getByTestId('menu-filter-tea').tap();
    await screen.getByTestId('menu-item-101').tap();
    await expect(screen.getByTestId('item-name'))
      .toHaveText('Masala Chai');

    await screen.getByTestId('item-size-large').tap();
    await expect(screen.getByTestId('item-price'))
      .toHaveText('$3.50');

    await screen.getByTestId('item-add').tap();
    await expect(screen.getByTestId('item-added'))
      .toHaveText('Added Large Masala Chai to your cart');
  });
