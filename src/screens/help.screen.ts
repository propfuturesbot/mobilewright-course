import { BaseScreen } from './base.screen';

/**
 * The help page is a web page inside the app (a WebView). Outside the page we use
 * native locators; inside it, `page()` gives a Playwright-style Page.
 */
export class HelpScreen extends BaseScreen {
  protected readonly loadedMarker = 'help-title';

  /** Native text the app shows after the web page reports a submitted form. */
  get receivedMessage() { return this.id('help-received'); }
  get back() { return this.id('help-back'); }

  /**
   * The web page inside the app. Use web selectors on what this returns.
   *
   * Not getByWebView({ testId: 'help-webview' }): on Android, react-native-webview puts
   * the testID on its wrapper view, not on the WebView itself, so that matches nothing.
   * This screen has exactly one web view, so we take the first.
   */
  async page() {
    return this.screen.getByWebView().first().page();
  }

  /**
   * Fills and sends the feedback form. The topic stays at its default, "order":
   * Mobilewright 1.0.1's web locators have no selectOption() at run time, even though
   * the type allows it, so a <select> cannot be changed yet. See docs/VERIFIED.md.
   */
  async sendFeedback(name: string, message: string): Promise<void> {
    const page = await this.page();
    await page.locator('#fb-name').fill(name);
    await page.locator('#fb-message').fill(message);
    await page.locator('#fb-send').tap();
  }
}
