/**
 * LAYER 6: FIXTURES. The one import every test uses:
 *
 *     import { test, expect } from '../../src/fixtures';
 *
 * A fixture is something a test asks for by name. Ask for `menuScreen` and you
 * get one, already wired to the right phone. Tests never write `new MenuScreen(...)`.
 */
import { test as base, expect } from '@mobilewright/test';
import { expect as webExpect } from '@playwright/test';
import { menu, money, priceOf, counts } from '../data/menu';
import { places } from '../data/places';
import { users } from '../data/users';
import { AuthFlow } from '../flows/auth.flow';
import { OrderFlow } from '../flows/order.flow';
import { CartScreen } from '../screens/cart.screen';
import { HelpScreen } from '../screens/help.screen';
import { ItemScreen } from '../screens/item.screen';
import { LoginScreen } from '../screens/login.screen';
import { MenuScreen } from '../screens/menu.screen';
import { SettingsScreen } from '../screens/settings.screen';
import { StoresScreen } from '../screens/stores.screen';
import { TabBar } from '../screens/tab-bar';
import { links } from '../utils/deeplinks';
import { answerPermissionPrompts } from '../utils/dialogs';
import { Navigator } from '../utils/navigator';
import type { Platform } from '../utils/platform';

type Fixtures = {
  /** 'ios' or 'android': the phone this test is running on. */
  os: Platform;
  loginScreen: LoginScreen;
  menuScreen: MenuScreen;
  itemScreen: ItemScreen;
  cartScreen: CartScreen;
  storesScreen: StoresScreen;
  settingsScreen: SettingsScreen;
  helpScreen: HelpScreen;
  tabs: TabBar;
  /** Opens deep links on either platform: `await navigator.open(links.cart())`. */
  navigator: Navigator;
  auth: AuthFlow;
  order: OrderFlow;
};

export const test = base.extend<Fixtures>({
  os: async ({ platform }, use) => {
    if (!platform) throw new Error('No platform set. Every project in mobilewright.config.ts must set use.platform.');
    await use(platform);
  },

  loginScreen: async ({ screen, os }, use) => use(new LoginScreen(screen, os)),
  menuScreen: async ({ screen, os }, use) => use(new MenuScreen(screen, os)),
  itemScreen: async ({ screen, os }, use) => use(new ItemScreen(screen, os)),
  cartScreen: async ({ screen, os }, use) => use(new CartScreen(screen, os)),
  storesScreen: async ({ screen, os }, use) => use(new StoresScreen(screen, os)),
  settingsScreen: async ({ screen, os }, use) => use(new SettingsScreen(screen, os)),
  helpScreen: async ({ screen, os }, use) => use(new HelpScreen(screen, os)),
  tabs: async ({ screen, os }, use) => use(new TabBar(screen, os)),

  navigator: async ({ device, screen, os }, use) => use(new Navigator(device, screen, os)),

  auth: async ({ navigator, loginScreen, menuScreen }, use) => use(new AuthFlow(navigator, loginScreen, menuScreen)),
  order: async ({ navigator, menuScreen, itemScreen, cartScreen, tabs }, use) =>
    use(new OrderFlow(navigator, menuScreen, itemScreen, cartScreen, tabs)),
});

export { expect };
/** Assertions for elements INSIDE a web page in the app (see help.screen.ts). */
export { webExpect };
/** Test data, re-exported so a test needs one import line. */
export { users, menu, places, links, money, priceOf, counts };
export { answerPermissionPrompts };
