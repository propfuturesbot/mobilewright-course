import { test, expect } from '@mobilewright/test';

test('HOME sends the app to the background, and it comes back',
  async ({ device, screen, app }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();

  await screen.pressButton('HOME');
  await expect
    .poll(async () => (await device.getForegroundApp()).bundleId)
    .not.toBe(app.bundleId);

  await device.launchApp(app.bundleId);
  await expect
    .poll(async () => (await device.getForegroundApp()).bundleId)
    .toBe(app.bundleId);
});

test('Back from a drink returns to the menu on both phones',
  async ({ device, screen, platform }) => {
  const goBack = async () => {
    if (platform === 'android') await screen.goBack();
    else await screen.getByTestId('item-back').tap();
  };

  await device.openUrl('brewstop://item/5');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Latte');

  await goBack();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('item-screen')).toBeHidden();
});
