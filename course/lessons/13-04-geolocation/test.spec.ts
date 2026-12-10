import { test, expect } from '@mobilewright/test';
import type { Device, Screen } from '@mobilewright/core';

const TOKYO = { latitude: 35.6762, longitude: 139.6503 };
const LONDON = { latitude: 51.5074, longitude: -0.1278 };

// The same helper as 13.1: taps the iPhone's "Open" prompt.
async function openLink(
  device: Device, screen: Screen, url: string,
) {
  await device.openUrl(url);
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
}

// Known issue (docs/VERIFIED.md): on the local Android 16 emulator,
// setGeolocation succeeds but the app never gets a location.
test.fixme(({ platform }) => platform === 'android',
  'setGeolocation does not reach the app on the Android emulator');

test.afterEach(async ({ device }) => {
  await device.setGeolocation(null);
});

test('finds the nearest store from a fake location',
  async ({ screen, device }) => {
  await device.setGeolocation(TOKYO);

  screen.on('dialog', async (dialog) => {
    if (dialog.type() === 'permission') await dialog.accept();
  });

  await openLink(device, screen, 'brewstop://stores');
  await screen.getByTestId('stores-find').tap();

  await expect(screen.getByTestId('stores-nearest-name'))
    .toHaveText('Brew Stop Shibuya', { timeout: 15_000 });
  await expect(screen.getByTestId('stores-nearest-distance'))
    .toHaveText('Less than 1 km away');

  await device.setGeolocation(LONDON);
  await screen.getByTestId('stores-find').tap();
  await expect(screen.getByTestId('stores-nearest-name'))
    .toHaveText('Brew Stop Covent Garden', { timeout: 15_000 });
});
