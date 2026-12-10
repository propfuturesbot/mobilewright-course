import type { User } from '../data/users';
import { BaseScreen } from './base.screen';

export class LoginScreen extends BaseScreen {
  protected readonly loadedMarker = 'login-title';

  get email() { return this.id('login-email'); }
  get password() { return this.id('login-password'); }
  get rememberMe() { return this.id('login-remember'); }
  get submit() { return this.id('login-submit'); }
  get error() { return this.id('login-error'); }
  get spinner() { return this.id('login-spinner'); }
  get welcomeBanner() { return this.id('welcome-banner'); }
  get welcomeDismiss() { return this.id('welcome-dismiss'); }

  /** Fills the form and submits it. Does not wait for the result: the test decides what to expect. */
  async signIn(user: User): Promise<void> {
    await this.email.fill(user.email);
    // mask keeps the password out of the report's step titles.
    await this.password.fill(user.password, { mask: true });
    await this.submit.tap();
  }

  /**
   * iPhone only: after a successful sign-in iOS may show its own "Save Password?" sheet.
   * While it is up, the app disappears from the accessibility tree and every next step
   * fails with "no matching element". This taps "Not Now" if the sheet appears within
   * `timeout` ms, and does nothing otherwise.
   *
   * It is iOS's sheet, not our app's, so it has no test ID: we find its button by role
   * and name. Simulators can have the sheet switched off once with
   * `npm run setup:ios-simulator`; cloud iPhones cannot, which is why this exists.
   */
  async dismissSavePasswordIfShown(timeout = 3_000): Promise<void> {
    if (this.os !== 'ios') return;
    const notNow = this.screen.getByRole('button', { name: 'Not Now' }).first();
    const shown = await notNow
      .waitFor({ state: 'visible', timeout })
      .then(() => true)
      .catch(() => false);
    if (shown) await notNow.tap();
  }
}
