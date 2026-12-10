import { test, expect } from '@mobilewright/test';

const toNumber = (price: string) => Number(price.replace('$', ''));

test('a large latte costs one dollar more than a small one',
  async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await screen.getByTestId('menu-item-5').tap();

  const price = screen.getByTestId('item-price');
  await expect(screen.getByTestId('item-name')).toHaveText('Latte');
  const small = await price.getText();
  expect(small).toMatch(/^\$\d+\.\d{2}$/);

  await screen.getByTestId('item-size-large').tap();
  await expect(price).not.toHaveText(small);
  const large = await price.getText();

  expect(toNumber(large) - toNumber(small)).toBeCloseTo(1);
  expect([small, large]).toEqual(['$4.00', '$5.00']);
});
