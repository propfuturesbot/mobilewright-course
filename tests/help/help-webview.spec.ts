import { test, expect, webExpect, links } from '../../src/fixtures';

test.describe('Help page (a web page inside the app)', () => {
  // Known issue, 2026-12-09: on the local Android emulator the first web-view session in a
  // run works, but the next one hangs in mobilecli's webview list call for 60 s and then
  // breaks the connection for the tests after it. Each test passes when run on its own.
  // Tracked in docs/VERIFIED.md. Remove this line once a full run passes on Android.
  test.fixme(({ os }) => os === 'android', 'a second web-view session in one run hangs mobilecli on Android');

  test.beforeEach(async ({ navigator, helpScreen }) => {
    await navigator.open(links.help);
    await helpScreen.expectLoaded();
  });

  test('the page loads inside the app', { tag: ['@regression'] }, async ({ helpScreen }) => {
    const page = await helpScreen.page();

    await webExpect(page.locator('#help-heading')).toHaveText('Help and feedback');
  });

  test('sending feedback reaches the app', { tag: ['@regression'] }, async ({ helpScreen }) => {
    await helpScreen.sendFeedback('Asha', 'The menu is easy to use.');

    // Inside the web page:
    const page = await helpScreen.page();
    await webExpect(page.locator('#thanks')).toHaveText('Thanks, Asha! We got your feedback.');
    // Outside it, in the native app:
    await expect(helpScreen.receivedMessage).toHaveText('Feedback received from Asha about order');
  });
});
