import { test, expect } from '@mobilewright/test';

test('turns the settings switches on and off',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://settings');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const orderUpdates = screen.getByTestId('settings-order-updates');
  const marketing = screen.getByTestId('settings-marketing');
  await expect(orderUpdates).toBeChecked();
  await expect(marketing).not.toBeChecked();

  await marketing.check();
  await orderUpdates.uncheck();
  await expect(marketing).toBeChecked();
  await expect(orderUpdates).not.toBeChecked();

  await marketing.check();
  await expect(marketing).toBeChecked();
});

test('sets Remember me to the state the test wants',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  const remember = screen.getByTestId('login-remember');
  const wantRemember = true;
  await remember.setChecked(wantRemember);
  await expect(remember).toBeChecked();

  await remember.setChecked(false);
  await expect(remember).not.toBeChecked();
});
