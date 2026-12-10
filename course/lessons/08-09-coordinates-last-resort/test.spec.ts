import { test, expect } from '@mobilewright/test';

test('taps the Cart tab by its position',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const cartTab = screen.getByTestId('tab-cart');
  await expect(cartTab).toBeVisible();
  const box = await cartTab.boundingBox();

  await screen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await expect(screen.getByTestId('cart-title'))
    .toHaveText('Your cart');
});

test('drags the menu list with a custom gesture',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const row = screen.getByTestId('menu-item-4');
  await expect(row).toBeVisible();
  const before = await row.boundingBox();
  const x = before.x + before.width / 2;
  const y = before.y + before.height / 2;

  await screen.gesture({
    pointers: [[{ x, y, time: 0 }, { x, y: y - 150, time: 800 }]],
  });

  const after = await row.boundingBox();
  expect(after.y).toBeLessThan(before.y);
});
