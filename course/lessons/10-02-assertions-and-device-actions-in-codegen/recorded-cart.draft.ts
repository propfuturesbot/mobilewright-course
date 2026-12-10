import { test, expect } from '@mobilewright/test';

test('test', async ({ device, screen }) => {
  await device.openUrl('brewstop://cart?add=1,201');
  await screen.getByRole('button', { name: 'Open' }).tap();
  await expect(screen.getByTestId('cart-total').nth(1))
    .toHaveText('$5.00');
  await screen.getByTestId('tab-settings').tap();
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-name'))
    .toHaveValue('Demo');
  await screen.tap(62, 21);
  await device.setGeolocation(
    { latitude: 35.6595, longitude: 139.7005 });
});
