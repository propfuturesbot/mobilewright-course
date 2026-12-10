import { test, expect } from '@mobilewright/test';

test('hides the keyboard before tapping the tab bar',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  await screen.getByTestId('menu-search').fill('latte');
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('6 items');

  await screen.keyboard.hide();
  await expect.poll(() => screen.keyboard.isVisible()).toBe(false);

  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-title')).toBeVisible();
});

test('saving the name closes the keyboard',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://settings');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  await screen.getByTestId('settings-name').fill('Asha');
  await screen.getByTestId('settings-save').tap();
  await expect(screen.getByTestId('settings-saved'))
    .toHaveText('Name saved');
  await expect.poll(() => screen.keyboard.isVisible()).toBe(false);
});
