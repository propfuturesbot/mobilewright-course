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

  /**
   * The title shows while the list is still loading (a spinner, about 0.7 s). Scrolling
   * then swipes past the rows before they exist, so "loaded" means the spinner is gone.
   */
  async expectLoaded(): Promise<void> {
    await super.expectLoaded();
    await this.spinner.waitFor({ state: 'hidden' });
  }

  async searchFor(text: string): Promise<void> {
    await this.search.fill(text);
  }

  async showOnly(name: MenuFilter): Promise<void> {
    await this.filter(name).tap();
  }

  /** Scrolls the list until the drink is on screen, then opens it. */
  async openItem(drink: Drink): Promise<void> {
    await this.scrollTo(drink);
    await this.item(drink).tap();
  }

  /**
   * `scrollIntoViewIfNeeded` treats "anywhere on the phone's screen" as in view. Two
   * things then go wrong on iOS: the list keeps gliding after the swipe (a tap on a
   * moving list only stops it), and the row can stop behind the header or the tab bar.
   * So: scroll, wait until the row holds still, and nudge it inside the list if needed.
   */
  private async scrollTo(drink: Drink): Promise<void> {
    const row = this.item(drink);
    for (let attempt = 1; attempt <= 5; attempt++) {
      await row.scrollIntoViewIfNeeded();
      // Two reads of the tree in a row: the same position means the list has stopped.
      const before = await row.boundingBox({ timeout: 2000 }).catch(() => null);
      const box = await row.boundingBox({ timeout: 2000 }).catch(() => null);
      if (!before || !box || before.y !== box.y) continue;
      const list = await this.id('menu-list').boundingBox();
      const above = list.y - box.y; // > 0: the top of the row is under the header
      const below = box.y + box.height - (list.y + list.height); // > 0: under the tab bar
      if (above <= 0 && below <= 0) return;
      // A short, slow swipe moves the list by about that much and does not glide.
      const x = list.x + list.width / 2;
      const y = list.y + list.height / 2;
      const distance = Math.max(above, below) + 24;
      await this.screen.swipe(above > 0 ? 'down' : 'up', { startX: x, startY: y, distance, duration: 600 });
    }
    throw new Error(`Could not bring ${drink.name} to rest inside the menu list`);
  }

  /** Long-press marks or unmarks a favourite. */
  async toggleFavorite(drink: Drink): Promise<void> {
    await this.scrollTo(drink);
    // React Native treats a press shorter than 500 ms as a tap, and the driver's default
    // long press is shorter than that on Android. Hold for a full second.
    await this.item(drink).longPress({ duration: 1000 });
  }
}
