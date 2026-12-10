import { test, expect } from '@mobilewright/test';
import type { Device, Screen } from '@mobilewright/core';

type Phone = { device: Device; screen: Screen; platform?: string };

// The one place that knows the iPhone asks before a link opens.
async function openLink(phone: Phone, url: string) {
  await phone.device.openUrl(url);
  if (phone.platform !== 'ios') return;
  const open = phone.screen
    .getByRole('button', { name: 'Open' })
    .first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
}

test('a link opens the Latte',
  async ({ device, screen, platform }) => {
  await openLink({ device, screen, platform }, 'brewstop://item/5');
  await expect(screen.getByTestId('item-name'))
    .toHaveText('Latte');
});

test('Back closes the drink',
  async ({ device, screen, platform }) => {
  test.skip(platform === 'ios', 'iPhones have no Back button');
  await openLink({ device, screen, platform }, 'brewstop://item/5');
  await screen.goBack();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
});
