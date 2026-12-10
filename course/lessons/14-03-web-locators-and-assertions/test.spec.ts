import { test, expect } from '@mobilewright/test';
import { expect as webExpect } from '@playwright/test';

test('the help page has its heading and its form',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://help');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('help-title')).toBeVisible();
  const page = await screen.getByWebView().first().page();

  await webExpect(page.locator('#help-heading'))
    .toHaveText('Help and feedback');
  await webExpect(
    page.getByRole('heading', { name: 'Help and feedback' }),
  ).toBeVisible();
  await webExpect(page.getByLabel('Your name')).toBeEmpty();
  await webExpect(page.getByPlaceholder('Tell us more'))
    .toBeVisible();
  await webExpect(page.getByTestId('fb-send'))
    .toHaveText('Send feedback');
  await webExpect(page.locator('details')).toHaveCount(2);
});
