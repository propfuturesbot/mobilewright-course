import { test, expect } from '@mobilewright/test';

let customer = '';

test.beforeAll(async ({}, workerInfo) => {
  // Runs ONCE per worker, before its first test. Real projects
  // create a test account through the backend's API here.
  customer = `Asha ${workerInfo.workerIndex}`;
});

test.afterAll(async () => {
  // The mirror image: delete what beforeAll created.
  customer = '';
});

test('a new name shows on the menu', async ({ device, screen }) => {
  await device.openUrl('brewstop://settings');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  await screen.getByTestId('settings-name').fill(customer);
  await screen.getByTestId('settings-save').tap();
  await expect(screen.getByTestId('settings-saved'))
    .toHaveText('Name saved');

  await screen.getByTestId('tab-menu').tap();
  await expect(screen.getByTestId('menu-title'))
    .toHaveText(`Hi ${customer}, what would you like?`);
});
