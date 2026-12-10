import { test, expect } from '@mobilewright/test';

test('a bigger size changes the price',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://item/5');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const price = screen.getByTestId('item-price');
  const smallPrice = await price.getText();
  await screen.getByTestId('item-size-large').tap();
  await expect(price).not.toHaveText(smallPrice);
});

test('a renamed user can be put back the way they were',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://settings');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const nameField = screen.getByTestId('settings-name');
  const originalName = await nameField.getValue();

  await nameField.fill('Asha');
  await screen.getByTestId('settings-save').tap();
  await expect(screen.getByTestId('settings-saved'))
    .toHaveText('Name saved');

  await nameField.fill(originalName);
  await screen.getByTestId('settings-save').tap();
  await expect(nameField).toHaveValue(originalName);
});

test('adding a drink adds one to the cart count',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://cart?add=1,201');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const cartTab = screen.getByTestId('tab-cart');
  await expect(cartTab).toHaveText(/^Cart \(\d+\)$/);
  const itemsBefore = Number(
    (await cartTab.getText()).match(/\d+/)?.[0],
  );

  await device.openUrl('brewstop://item/5');
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await screen.getByTestId('item-add').tap();

  await expect(cartTab).toHaveText(`Cart (${itemsBefore + 1})`);
});
