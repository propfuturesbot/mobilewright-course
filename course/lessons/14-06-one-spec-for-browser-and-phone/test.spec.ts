import { test, expect } from '@mobilewright/test';
import { expect as webExpect, type Page } from '@playwright/test';

// The body: plain Playwright. Nothing in it says phone or browser.
async function sendFeedback(page: Page) {
  await page.locator('#fb-name').fill('Asha');
  await page.locator('#fb-message').fill('Lovely latte');
  await page.locator('#fb-send').click();
  await webExpect(page.locator('#thanks'))
    .toHaveText('Thanks, Asha! We got your feedback.');
}

test('the feedback body runs in the app',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://help');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('help-title')).toBeVisible();
  const page = await screen.getByWebView().first().page();
  await sendFeedback(page);
});
