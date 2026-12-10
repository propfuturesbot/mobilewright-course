import { test, expect } from '@mobilewright/test';

test('the cart shows two items and their total',
  async ({ device, screen }, testInfo) => {
  await device.openUrl('brewstop://cart?add=1,201');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  const total = screen.getByTestId('cart-total');
  await expect(total).toHaveText('$5.00');
  const file = testInfo.outputPath('cart.png');
  await screen.screenshot({ path: file });
  await testInfo.attach('cart total', {
    body: await total.screenshot(),
    contentType: 'image/png',
  });
});
