import { test, expect } from '@mobilewright/test';

test('a second espresso updates the total',
  { tag: '@smoke' },
  async ({ device, screen }) => {
    await test.step('open a cart with two items', async () => {
      await device.openUrl('brewstop://cart?add=1,201');
      const open = screen
        .getByRole('button', { name: 'Open' })
        .first();
      if (await open.isVisible({ timeout: 2_000 }))
        await open.tap();
    });

    await test.step('check the starting total', async () => {
      await expect(screen.getByTestId('cart-total'))
        .toHaveText('$5.00');
    });

    await test.step('add a second espresso', async () => {
      await screen.getByTestId('cart-plus-1-small').tap();
      await expect(screen.getByTestId('cart-qty-1-small'))
        .toHaveText('2');
    });

    await test.step('check the new total', async () => {
      await expect(screen.getByTestId('cart-total'))
        .toHaveText('$8.00');
    });
  });
