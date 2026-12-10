import { test, expect, links, menu, money } from '../../src/fixtures';

test.describe('Deep links', () => {
  test('a link opens one drink', { tag: ['@regression'] }, async ({ navigator, itemScreen }) => {
    await navigator.open(links.item(menu.masalaChai.id));

    await expect(itemScreen.name).toHaveText(menu.masalaChai.name);
  });

  test('a link fills the cart', { tag: ['@smoke'] }, async ({ navigator, cartScreen }) => {
    await navigator.open(links.cart([menu.espresso.id, menu.butterCroissant.id]));

    await expect(cartScreen.total).toHaveText(money(menu.espresso.price + menu.butterCroissant.price));
  });

  test('the link opens our app, not another one', { tag: ['@regression'] }, async ({ navigator, device, app }) => {
    await navigator.open(links.menu);

    const foreground = await device.getForegroundApp();
    expect(foreground.bundleId).toBe(app.bundleId);
  });
});
