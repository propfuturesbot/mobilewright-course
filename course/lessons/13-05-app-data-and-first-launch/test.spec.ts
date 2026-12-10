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

// clearData() works on Android and iPhone simulators. A real
// iPhone cannot clear an app's data, so skip instead of failing.
test.skip(({ platform, deviceType }) =>
  platform === 'ios' && deviceType === 'real',
  'Real iPhones cannot clear app data');

test.afterEach(async ({ app, device, screen }) => {
  // Leave the phone as a returning user: data cleared,
  // the welcome banner already seen.
  await app.clearData();
  await device.launchApp(app.bundleId);
  await screen.getByTestId('welcome-dismiss').tap();
});

test('the welcome banner shows once, then never again',
  async ({ app, device, screen }) => {
  await app.clearData();
  await device.launchApp(app.bundleId);

  const banner = screen.getByTestId('welcome-banner');
  await expect(banner).toBeVisible();
  await screen.getByTestId('welcome-dismiss').tap();
  await expect(banner).toBeHidden();

  await device.terminateApp(app.bundleId);
  await device.launchApp(app.bundleId);
  await expect(screen.getByTestId('login-title')).toBeVisible();
  await expect(banner).toBeHidden();
});

test('a fresh start asks for location again',
  async ({ app, device, screen }) => {
  await app.clearData();
  await device.launchApp(app.bundleId);
  await openLink(device, screen, 'brewstop://stores');

  const asked = screen.waitForEvent('dialog');
  await screen.getByTestId('stores-find').tap();
  const prompt = await asked;
  expect(prompt.type()).toBe('permission');
  await prompt.dismiss();

  await expect(screen.getByTestId('stores-denied'))
    .toHaveText('Location permission denied');
});
