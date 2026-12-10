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

test.beforeEach(async ({ device, screen }) => {
  await openLink(device, screen, 'brewstop://cart?add=1,201');
  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$5.00');
});

test('placing an order asks first, then confirms',
  async ({ screen }) => {
  const asked = screen.waitForEvent('dialog');
  await screen.getByTestId('cart-checkout').tap();
  const dialog = await asked;

  // Android reports this alert's title as "", so check the message.
  expect(dialog.message()).toBe('Your total is $5.00.');
  await dialog.accept();

  await expect(screen.getByTestId('order-number'))
    .toContainText('Order #');
});

test('"Keep items" leaves the cart alone', async ({ screen }) => {
  const asked = screen.waitForEvent('dialog');
  await screen.getByTestId('cart-clear').tap();
  await (await asked).tap('Keep items');

  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$5.00');
  await expect(screen.getByTestId('cart-empty')).toBeHidden();
});

test('a standing answer: clear the cart', async ({ screen }) => {
  screen.on('dialog', (dialog) => dialog.accept());
  await screen.getByTestId('cart-clear').tap();

  await expect(screen.getByTestId('cart-empty'))
    .toHaveText('Your cart is empty');
});
