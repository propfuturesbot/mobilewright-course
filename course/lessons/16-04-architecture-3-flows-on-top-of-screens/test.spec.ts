import { test, expect } from '@mobilewright/test';
import { LoginScreen } from '../../../src/screens/login.screen';
import { MenuScreen } from '../../../src/screens/menu.screen';
import { ItemScreen } from '../../../src/screens/item.screen';
import { CartScreen } from '../../../src/screens/cart.screen';
import { TabBar } from '../../../src/screens/tab-bar';
import { users, type User } from '../../../src/data/users';
import { menu, priceOf, type Drink, type Size }
  from '../../../src/data/menu';

// A flow is a task that crosses screens. It sets up, never checks.
class SignInFlow {
  constructor(
    private readonly login: LoginScreen,
    private readonly menu: MenuScreen,
  ) {}

  async as(user: User) {
    await test.step(`Sign in as ${user.email}`, async () => {
      await this.login.signIn(user);
      await this.login.dismissSavePasswordIfShown();
      await this.menu.expectLoaded();
    });
  }
}

class AddToCartFlow {
  constructor(
    private readonly menu: MenuScreen,
    private readonly item: ItemScreen,
    private readonly tabs: TabBar,
    private readonly cart: CartScreen,
  ) {}

  async add(drink: Drink, size: Size) {
    await test.step(`Add ${size} ${drink.name}`, async () => {
      await this.menu.openItem(drink);
      await this.item.choose(size);
      await this.item.add();
      await this.item.addedMessage.waitFor({ state: 'visible' });
      await this.item.goBack();
      await this.tabs.open('cart');
      await this.cart.expectLoaded();
    });
  }
}

test('signs in and adds a large latte to the cart',
  async ({ screen, platform }) => {
  if (!platform) throw new Error('No platform set');
  const login = new LoginScreen(screen, platform);
  const menuScreen = new MenuScreen(screen, platform);
  const item = new ItemScreen(screen, platform);
  const tabs = new TabBar(screen, platform);
  const cart = new CartScreen(screen, platform);
  const signIn = new SignInFlow(login, menuScreen);
  const order = new AddToCartFlow(menuScreen, item, tabs, cart);

  await signIn.as(users.standard);
  await order.add(menu.latte, 'Large');

  await expect(cart.lineName(menu.latte, 'Large'))
    .toHaveText(`Large ${menu.latte.name}`);
  await expect(cart.total).toHaveText(priceOf(menu.latte, 'Large'));
});
