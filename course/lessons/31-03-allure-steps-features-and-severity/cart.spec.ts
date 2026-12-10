import { test, expect } from '@mobilewright/test';
import * as allure from 'allure-js-commons';

test('adds a small Espresso to the cart', async ({ screen }) => {
  await allure.feature('Ordering');
  await allure.story('Add a drink to the cart');
  await allure.severity(allure.Severity.CRITICAL);

  await test.step('Sign in as the demo user', async () => {
    await screen.getByTestId('login-email')
      .fill('demo@brewstop.app');
    await screen.getByTestId('login-password')
      .fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();
  });

  await test.step('Add a small Espresso', async () => {
    await screen.getByTestId('menu-item-1').tap();
    await screen.getByTestId('item-size-small').tap();
    await screen.getByTestId('item-add').tap();
    await expect(screen.getByTestId('item-added')).toBeVisible();
  });

  await test.step('The cart shows the price', async () => {
    await screen.getByTestId('tab-cart').tap();
    await expect(screen.getByTestId('cart-total'))
      .toHaveText('$3.00');
  });
});
