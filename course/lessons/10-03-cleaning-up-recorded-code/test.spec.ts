import { test, expect } from '@mobilewright/test';

test('a cart link signs Demo in and fills the cart',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://cart?add=1,201');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$5.00');
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-name'))
    .toHaveValue('Demo');
});
