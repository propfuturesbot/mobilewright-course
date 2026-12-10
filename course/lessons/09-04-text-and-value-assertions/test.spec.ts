import { test, expect } from '@mobilewright/test';

test('checks the menu text and the value in the search field',
  async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  const count = screen.getByTestId('menu-count');
  await expect(count).toHaveText(/^\d+ items$/);
  await expect(screen.getByTestId('menu-title'))
    .toContainText('Demo');

  const search = screen.getByTestId('menu-search');
  await search.fill('latte');
  await expect(search).toHaveValue('latte');
  await expect(count).toHaveText('6 items');

  await search.fill('pizza');
  await expect(screen.getByTestId('menu-empty'))
    .toContainText('nothing matches', { ignoreCase: true });
});
