import { BaseScreen } from './base.screen';

export type Tab = 'menu' | 'cart' | 'stores' | 'settings';

/** The bar at the bottom of every signed-in screen. A component, shared by all screens. */
export class TabBar extends BaseScreen {
  protected readonly loadedMarker = 'tab-menu';

  tab(name: Tab) { return this.id(`tab-${name}`); }

  async open(name: Tab): Promise<void> {
    // On Android an open keyboard covers the tab bar, and the tap lands on the keyboard.
    if (await this.screen.keyboard.isVisible()) await this.screen.keyboard.hide();
    await this.tab(name).tap();
  }
}
