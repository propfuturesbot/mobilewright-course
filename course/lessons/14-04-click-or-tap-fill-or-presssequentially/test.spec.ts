import { test, expect } from '@mobilewright/test';
import { expect as webExpect } from '@playwright/test';

test('a synthetic click, a real tap, and two ways to type',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://help');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('help-title')).toBeVisible();
  const page = await screen.getByWebView().first().page();

  const refund = page.getByText('Can I get a refund?');
  const answer = page.locator('#faq-refund-answer');
  await refund.click();
  await webExpect(answer).toBeVisible();
  await refund.tap();
  await webExpect(answer).toBeHidden();

  await page.locator('#fb-name').fill('Asha');
  await page.locator('#fb-message')
    .pressSequentially('Lovely latte');
  await webExpect(page.locator('#fb-name')).toHaveValue('Asha');
  await webExpect(page.locator('#fb-message'))
    .toHaveValue('Lovely latte');
});
