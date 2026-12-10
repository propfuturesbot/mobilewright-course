import { test, expect } from '@mobilewright/test';

test('opens a cinnamon roll with locators from the Inspector',
  async ({ screen }) => {
    await screen.getByTestId('login-email')
      .fill('demo@brewstop.app');
    await screen.getByTestId('login-password')
      .fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();

    await screen.getByTestId('menu-filter-bakery').tap();
    await expect(screen.getByTestId('menu-count'))
      .toHaveText('12 items');

    await screen.getByTestId('menu-item-205').tap();
    await expect(screen.getByTestId('item-name'))
      .toHaveText('Cinnamon Roll');
    await expect(screen.getByTestId('item-price'))
      .toHaveText('$3.00');
  });
