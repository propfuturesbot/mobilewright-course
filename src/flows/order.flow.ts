import { test } from '@mobilewright/test';
import type { Drink, Size } from '../data/menu';
import type { CartScreen } from '../screens/cart.screen';
import type { ItemScreen } from '../screens/item.screen';
import type { MenuScreen } from '../screens/menu.screen';
import type { TabBar } from '../screens/tab-bar';
import { links } from '../utils/deeplinks';
import type { Navigator } from '../utils/navigator';

export class OrderFlow {
  constructor(
    private readonly navigator: Navigator,
    private readonly menu: MenuScreen,
    private readonly item: ItemScreen,
    private readonly cart: CartScreen,
    private readonly tabs: TabBar,
  ) {}

  /** Adds a drink through the menu, the way a customer does. Ends back on the menu. */
  async addFromMenu(drink: Drink, size: Size = 'Small'): Promise<void> {
    await test.step(`Add ${size} ${drink.name} from the menu`, async () => {
      await this.menu.openItem(drink);
      await this.item.expectLoaded();
      await this.item.choose(size);
      await this.item.add();
      // Wait for the app to confirm the add before leaving. Pressing Back too soon can
      // close the screen before the app has handled the tap, and the add is lost.
      await this.item.addedMessage.waitFor({ state: 'visible' });
      await this.item.goBack();
      await this.menu.expectLoaded();
    });
  }

  /** Opens the cart with these drinks already in it (size Small), using a deep link. */
  async startWithCart(drinks: Drink[]): Promise<void> {
    await test.step(`Start with ${drinks.map((d) => d.name).join(', ')} in the cart`, async () => {
      await this.navigator.open(links.cart(drinks.map((d) => d.id)));
      await this.cart.expectLoaded();
    });
  }

  async openCart(): Promise<void> {
    await this.tabs.open('cart');
    await this.cart.expectLoaded();
  }
}
