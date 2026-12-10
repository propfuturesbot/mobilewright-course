import { test, expect, users, menu, priceOf }
  from '../../../src/fixtures';

test('signs in and adds a large latte to the cart',
  { tag: ['@regression'] },
  async ({ auth, order, cartScreen }) => {
  await auth.signInThroughForm(users.standard);
  await order.addFromMenu(menu.latte, 'Large');
  await order.openCart();

  await expect(cartScreen.lineName(menu.latte, 'Large'))
    .toHaveText(`Large ${menu.latte.name}`);
  await expect(cartScreen.total)
    .toHaveText(priceOf(menu.latte, 'Large'));
});
