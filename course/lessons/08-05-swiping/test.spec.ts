import { test, expect } from '@mobilewright/test';

test('a swipe on the menu list scrolls it',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const list = screen.getByTestId('menu-list');
  const espresso = screen.getByTestId('menu-item-1');
  await expect(espresso).toBeVisible();

  await list.swipe({ direction: 'up' });
  await expect(espresso).toBeHidden();
});

test('a short, slow swipe moves the list a little',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const cappuccino = screen.getByTestId('menu-item-4');
  await expect(cappuccino).toBeVisible();
  const before = await cappuccino.boundingBox();

  await screen.swipe('up', { distance: 150, duration: 800 });

  const after = await cappuccino.boundingBox();
  expect(after.y).toBeLessThan(before.y);
});
