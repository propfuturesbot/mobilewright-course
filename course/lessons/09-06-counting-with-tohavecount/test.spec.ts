import { test, expect } from '@mobilewright/test';

test('counts the rows a search leaves on the menu',
  async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  const rows = screen.getByTestId('menu-list').getByRole('button');
  const search = screen.getByTestId('menu-search');

  await search.fill('mocha');
  await expect(rows).toHaveCount(2);
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('2 items');

  await search.fill('espresso');
  await expect(rows).toHaveCount(1);

  await search.fill('pizza');
  await expect(screen.getByTestId('menu-empty')).toBeVisible();
  await expect(rows).toHaveCount(0);
});
