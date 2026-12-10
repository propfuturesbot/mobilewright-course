import { test, expect, menu } from '../../../src/fixtures';

test.describe('Ordering', () => {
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
