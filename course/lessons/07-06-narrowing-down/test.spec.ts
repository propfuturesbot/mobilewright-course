import { test, expect } from '@mobilewright/test';

test('picks single rows out of the menu list',
  async ({ screen }) => {
    await screen.getByTestId('login-email')
      .fill('demo@brewstop.app');
    await screen.getByTestId('login-password')
      .fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();

    const rows = screen.getByTestId('menu-list')
      .getByRole('button');

    await rows.filter({ hasText: 'Cappuccino' }).tap();
    await expect(screen.getByTestId('item-name'))
      .toHaveText('Cappuccino');
    await screen.getByTestId('item-back').tap();

    await rows.nth(1).tap();
    await expect(screen.getByTestId('item-name'))
      .toHaveText('Americano');
    await screen.getByTestId('item-back').tap();

    await rows.filter({ hasText: 'Latte' }).first().tap();
    await expect(screen.getByTestId('item-name'))
      .toHaveText('Latte');
  });
