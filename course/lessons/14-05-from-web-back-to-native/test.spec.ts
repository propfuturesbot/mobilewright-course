import { test, expect } from '@mobilewright/test';
import { expect as webExpect } from '@playwright/test';

test('feedback sent from the web page reaches the app',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://help');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('help-title')).toBeVisible();
  const page = await screen.getByWebView().first().page();

  await page.locator('#fb-name').fill('Asha');
  await page.locator('#fb-message')
    .fill('The menu is easy to use.');
  await page.locator('#fb-send').tap();

  // Inside the web page:
  await webExpect(page.locator('#thanks'))
    .toHaveText('Thanks, Asha! We got your feedback.');
  // Outside it, in the native app:
  await expect(screen.getByTestId('help-received'))
    .toHaveText('Feedback received from Asha about order');
});
