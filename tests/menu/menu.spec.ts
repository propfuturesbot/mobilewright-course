import { test, expect, menu, counts, priceOf } from '../../src/fixtures';

test.describe('Menu', () => {
  test.beforeEach(async ({ auth }) => {
    await auth.startSignedIn();
  });

  test('shows the whole menu', { tag: ['@smoke'] }, async ({ menuScreen }) => {
    await expect(menuScreen.count).toHaveText(`${counts.all} items`);
    await expect(menuScreen.item(menu.espresso)).toBeVisible();
  });

  test('search narrows the list', { tag: ['@regression'] }, async ({ menuScreen }) => {
    await menuScreen.searchFor('latte');

    // Latte, Iced Latte, Vanilla Latte, Caramel Latte, Matcha Latte, Turmeric Latte
    await expect(menuScreen.count).toHaveText('6 items');
    await expect(menuScreen.item(menu.latte)).toBeVisible();
    await expect(menuScreen.item(menu.espresso)).toBeHidden();
  });

  test('a search with no match says so', { tag: ['@regression'] }, async ({ menuScreen }) => {
    await menuScreen.searchFor('pizza');

    await expect(menuScreen.emptyMessage).toHaveText('Nothing matches your search');
  });

  test('a category filter shows only that category', { tag: ['@regression'] }, async ({ menuScreen }) => {
    await menuScreen.showOnly('tea');

    await expect(menuScreen.count).toHaveText(`${counts.tea} items`);
    await expect(menuScreen.item(menu.masalaChai)).toBeVisible();
  });

  test('the last item can be reached by scrolling', { tag: ['@regression'] }, async ({ menuScreen, itemScreen }) => {
    await menuScreen.openItem(menu.scone);

    await expect(itemScreen.name).toHaveText(menu.scone.name);
    await expect(itemScreen.price).toHaveText(priceOf(menu.scone));
  });

  test('a long press marks a favourite', { tag: ['@regression'] }, async ({ menuScreen }) => {
    await menuScreen.toggleFavorite(menu.espresso);

    await expect(menuScreen.favoriteRow(menu.espresso)).toBeVisible();
  });
});
