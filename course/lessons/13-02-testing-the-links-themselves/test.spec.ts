import { test, expect } from '@mobilewright/test';
import type { Device, Screen } from '@mobilewright/core';

// The same helper as 13.1: taps the iPhone's "Open" prompt.
async function openLink(
  device: Device, screen: Screen, url: string,
) {
  await device.openUrl(url);
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
}

test('a link fills the cart', async ({ device, screen }) => {
  await openLink(device, screen, 'brewstop://cart?add=1,201');

  await expect(screen.getByTestId('cart-line-name-1-small'))
    .toHaveText('Small Espresso');
  await expect(screen.getByTestId('cart-line-name-201-small'))
    .toHaveText('Small Butter Croissant');
  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$5.00');
});

test('the link opens our app, not another one',
  async ({ device, screen, app }) => {
  await openLink(device, screen, 'brewstop://menu');

  const foreground = await device.getForegroundApp();
  expect(foreground.bundleId).toBe(app.bundleId);
  await expect(screen.getByTestId('menu-title')).toBeVisible();
});

test('a link to a missing drink lands on the menu',
  async ({ device, screen }) => {
  await openLink(device, screen, 'brewstop://item/999');

  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('item-screen')).toBeHidden();
});
