import { test, expect, menu, money, priceOf } from '../../src/fixtures';

test.describe('Ordering', () => {
  test('a customer orders a drink from the menu', { tag: ['@smoke'] }, async ({ auth, order, itemScreen, menuScreen, cartScreen }) => {
    await auth.startSignedIn();

    await menuScreen.openItem(menu.latte);
    await itemScreen.choose('Large');
    await expect(itemScreen.price).toHaveText(priceOf(menu.latte, 'Large'));
    await itemScreen.add();
    await expect(itemScreen.addedMessage).toHaveText(`Added Large ${menu.latte.name} to your cart`);

    await order.openCart();
    await expect(cartScreen.total).toHaveText(priceOf(menu.latte, 'Large'));

    const dialog = await cartScreen.placeOrderAnd('accept');
    // Assert the message, not the title: Android reports this alert's title as empty.
    expect(dialog.message).toBe(`Your total is ${priceOf(menu.latte, 'Large')}.`);
    await expect(cartScreen.orderNumber).toContainText('Order #');
  });

  test('changing the quantity changes the total', { tag: ['@regression'] }, async ({ order, cartScreen }) => {
    await order.startWithCart([menu.espresso, menu.butterCroissant]);
    await expect(cartScreen.total).toHaveText(money(menu.espresso.price + menu.butterCroissant.price));

    await cartScreen.increase(menu.espresso);

    await expect(cartScreen.quantity(menu.espresso)).toHaveText('2');
    await expect(cartScreen.lineTotal(menu.espresso)).toHaveText(priceOf(menu.espresso, 'Small', 2));
    await expect(cartScreen.total).toHaveText(money(menu.espresso.price * 2 + menu.butterCroissant.price));
  });

  test('taking the last one out removes the line', { tag: ['@regression'] }, async ({ order, cartScreen }) => {
    await order.startWithCart([menu.espresso]);

    await cartScreen.decrease(menu.espresso);

    await expect(cartScreen.emptyMessage).toHaveText('Your cart is empty');
  });

  test('cancelling the confirmation keeps the cart', { tag: ['@regression'] }, async ({ order, cartScreen }) => {
    await order.startWithCart([menu.espresso]);

    await cartScreen.placeOrderAnd('dismiss');

    await expect(cartScreen.total).toHaveText(priceOf(menu.espresso));
    await expect(cartScreen.orderNumber).toBeHidden();
  });

  test('the same drink in two sizes makes two lines', { tag: ['@regression'] }, async ({ auth, order, cartScreen }) => {
    await auth.startSignedIn();

    await order.addFromMenu(menu.latte, 'Small');
    await order.addFromMenu(menu.latte, 'Large');
    await order.openCart();

    await expect(cartScreen.lineName(menu.latte, 'Small')).toHaveText(`Small ${menu.latte.name}`);
    await expect(cartScreen.lineName(menu.latte, 'Large')).toHaveText(`Large ${menu.latte.name}`);
    await expect(cartScreen.total).toHaveText(money(menu.latte.price * 2 + 1));
  });

  test('the cart tab shows how many items are in it', { tag: ['@regression'] }, async ({ auth, order, tabs }) => {
    await auth.startSignedIn();

    await order.addFromMenu(menu.espresso);
    await order.addFromMenu(menu.masalaChai, 'Medium');

    await expect(tabs.tab('cart')).toHaveText('Cart (2)');
  });

  test(
    'clearing the cart empties it after confirmation',
    { tag: ['@regression'] },
    async ({ order, cartScreen }) => {
      await order.startWithCart([
        menu.espresso,
        menu.butterCroissant,
      ]);

      const dialog = await cartScreen.clearAnd('accept');

      // Assert the message, not the title: Android reports this
      // alert's title as empty.
      expect(dialog.message).toBe('This removes every item.');
      await expect(cartScreen.emptyMessage).toHaveText(
        'Your cart is empty',
      );
    },
  );
});
