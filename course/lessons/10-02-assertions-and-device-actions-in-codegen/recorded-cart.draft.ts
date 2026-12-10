import { test, expect } from '@mobilewright/test';

test('test', async ({ device, screen }) => {
  await device.openUrl('brewstop://cart?add=1,201');
  await expect(screen.getByTestId('cart-total'))
    .toHaveText('$5.00');
  await screen.getByTestId('tab-settings').tap();
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-name'))
    .toHaveValue('Demo');
  await screen.getByRole('text', { name: '1:23 PM' }).tap();
  await device.setGeolocation(
    { latitude: 35.6595, longitude: 139.7005 });
});
