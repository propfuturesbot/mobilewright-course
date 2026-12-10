import { test, expect } from '@mobilewright/test';

test('a long press marks a favourite, a tap opens the drink',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const espresso = screen.getByTestId('menu-item-1');
  await espresso.longPress({ duration: 1000 });
  await expect(screen.getByLabel('Espresso, $3.00, favorite'))
    .toBeVisible();

  await espresso.longPress({ duration: 1000 });
  await expect(screen.getByLabel('Espresso, $3.00')).toBeVisible();

  await espresso.tap();
  await expect(screen.getByTestId('item-name'))
    .toHaveText('Espresso');
});
