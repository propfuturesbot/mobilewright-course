import { test, expect } from '@mobilewright/test';
import type { Device, Screen } from '@mobilewright/core';

/**
 * Opens a deep link on either phone. On an iPhone, iOS first asks
 * "Open in 'Brew Stop'?", and the app stays in the background
 * until someone taps Open. Android never asks.
 */
async function openLink(
  device: Device, screen: Screen, url: string,
) {
  await device.openUrl(url);
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
}

test('a link opens one drink', async ({ device, screen }) => {
  await openLink(device, screen, 'brewstop://item/5');

  await expect(screen.getByTestId('item-name')).toHaveText('Latte');
  await expect(screen.getByTestId('item-price'))
    .toHaveText('$4.00');
});

test.describe('signed in without the form', () => {
  test.beforeEach(async ({ device, screen }) => {
    await openLink(device, screen, 'brewstop://login?as=demo');
    await expect(screen.getByTestId('menu-title')).toBeVisible();
  });

  test('search finds the chai', async ({ screen }) => {
    await screen.getByTestId('menu-search').fill('masala');
    await expect(screen.getByTestId('menu-item-101')).toBeVisible();
  });

  test('the stores tab is one tap away', async ({ screen }) => {
    await screen.getByTestId('tab-stores').tap();
    await expect(screen.getByTestId('stores-title'))
      .toHaveText('Stores');
  });
});
