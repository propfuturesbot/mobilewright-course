import { readFileSync } from 'node:fs';
import { test, expect as webExpect, type Page }
  from '@playwright/test';

const html = readFileSync(`${__dirname}/help.html`, 'utf8');

// The body: plain Playwright. Nothing in it says phone or browser.
async function sendFeedback(page: Page) {
  await page.locator('#fb-name').fill('Asha');
  await page.locator('#fb-message').fill('Lovely latte');
  await page.locator('#fb-send').click();
  await webExpect(page.locator('#thanks'))
    .toHaveText('Thanks, Asha! We got your feedback.');
}

test('the feedback body runs in a browser', async ({ page }) => {
  await page.setContent(html);
  await sendFeedback(page);
});
