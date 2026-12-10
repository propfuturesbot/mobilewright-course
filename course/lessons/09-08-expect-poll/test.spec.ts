import { test, expect } from '@mobilewright/test';

test('a search narrows the menu and the label agrees with the list',
  async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  const menuCount = screen.getByTestId('menu-count');
  const itemsShown = async () =>
    parseInt(await menuCount.getText(), 10);

  await expect.poll(itemsShown).toBeGreaterThan(0);
  const everything = await itemsShown();

  await screen.getByTestId('menu-search').fill('latte');
  await expect
    .poll(itemsShown, 'the search should narrow the menu')
    .toBeLessThan(everything);

  const rows = screen.getByTestId('menu-list').getByRole('button');
  await screen.getByTestId('menu-search').fill('mocha');
  await expect
    .poll(
      async () => ({
        label: await itemsShown(),
        rows: await rows.count(),
      }),
      { timeout: 10_000 },
    )
    .toEqual({ label: 2, rows: 2 });
});
