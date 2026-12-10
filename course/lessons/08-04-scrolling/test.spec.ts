import { test, expect } from '@mobilewright/test';

test('scrolls to the last item on the menu and back to the top',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  await expect(screen.getByTestId('menu-count'))
    .toHaveText('40 items');

  const scone = screen.getByTestId('menu-item-212');
  await scone.scrollIntoViewIfNeeded({ maxSwipes: 15 });
  await expect(scone).toBeVisible();

  const espresso = screen.getByTestId('menu-item-1');
  await espresso.scrollIntoViewIfNeeded({
    direction: 'down',
    maxSwipes: 15,
  });
  await expect(espresso).toBeVisible();

  await scone.scrollIntoViewIfNeeded({ maxSwipes: 15 });
  await scone.tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Scone');
});
