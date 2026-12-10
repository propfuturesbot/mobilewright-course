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

test.afterEach(async ({ device }) => {
  // The phone stays sideways unless we turn it back.
  await device.setOrientation('portrait');
});

test('the menu still works in landscape',
  async ({ device, screen }) => {
  await openLink(device, screen, 'brewstop://login?as=demo');
  await expect(screen.getByTestId('menu-title')).toBeVisible();

  await device.setOrientation('landscape');
  await expect.poll(() => device.getOrientation())
    .toBe('landscape');

  await screen.getByTestId('menu-search').fill('latte');
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('6 items');
});
