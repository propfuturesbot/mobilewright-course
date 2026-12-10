import { priceOf, type Drink } from '../data/menu';
import { BaseScreen } from './base.screen';

export type MenuFilter = 'all' | 'coffee' | 'tea' | 'bakery';

export class MenuScreen extends BaseScreen {
  protected readonly loadedMarker = 'menu-title';

  get title() { return this.id('menu-title'); }
  get search() { return this.id('menu-search'); }
  get count() { return this.id('menu-count'); }
  get emptyMessage() { return this.id('menu-empty'); }
  get spinner() { return this.id('menu-spinner'); }
  filter(name: MenuFilter) { return this.id(`menu-filter-${name}`); }
  item(drink: Drink) { return this.id(`menu-item-${drink.id}`); }
  /**
   * The row for a drink that is marked as a favourite. The star is part of the row's
   * spoken label, so this is the one place we locate by label instead of test ID.
   */
  favoriteRow(drink: Drink) { return this.screen.getByLabel(`${drink.name}, ${priceOf(drink)}, favorite`); }

  async searchFor(text: string): Promise<void> {
    await this.search.fill(text);
  }

  async showOnly(name: MenuFilter): Promise<void> {
    await this.filter(name).tap();
  }

  /** Scrolls the list until the drink is on screen, then opens it. */
  async openItem(drink: Drink): Promise<void> {
    await this.item(drink).scrollIntoViewIfNeeded();
    await this.item(drink).tap();
  }

  /** Long-press marks or unmarks a favourite. */
  async toggleFavorite(drink: Drink): Promise<void> {
    await this.item(drink).scrollIntoViewIfNeeded();
    // React Native treats a press shorter than 500 ms as a tap, and the driver's default
    // long press is shorter than that on Android. Hold for a full second.
    await this.item(drink).longPress({ duration: 1000 });
  }
}
