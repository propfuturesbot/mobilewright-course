/**
 * LAYER 5: FLOWS. A flow is a business task that crosses several screens:
 * "sign in", "order a drink". Tests read like the task; screens hold the detail.
 *
 * Rule for this layer: a flow gets the app into a state. It does not check the
 * thing a test is about. A flow may wait for a screen to load, because the next
 * step needs it.
 */
import { test } from '@mobilewright/test';
import { users, type User } from '../data/users';
import type { LoginScreen } from '../screens/login.screen';
import type { MenuScreen } from '../screens/menu.screen';
import { links } from '../utils/deeplinks';
import type { Navigator } from '../utils/navigator';

export class AuthFlow {
  constructor(
    private readonly navigator: Navigator,
    private readonly login: LoginScreen,
    private readonly menu: MenuScreen,
  ) {}

  /** Signs in through the form, the way a customer does. Use it in tests ABOUT signing in. */
  async signInThroughForm(user: User = users.standard): Promise<void> {
    await test.step(`Sign in as ${user.email}`, async () => {
      await this.login.expectLoaded();
      await this.login.signIn(user);
      await this.login.dismissSavePasswordIfShown();
      await this.menu.expectLoaded();
    });
  }

  /**
   * Signs in with a deep link, skipping the form. Use it in every test that is NOT
   * about signing in: it is faster, and a broken login form then fails one test, not all.
   */
  async startSignedIn(): Promise<void> {
    await test.step('Start signed in (deep link)', async () => {
      await this.navigator.open(links.signedIn);
      await this.menu.expectLoaded();
    });
  }
}
