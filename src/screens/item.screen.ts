import type { Size } from '../data/menu';
import { BaseScreen } from './base.screen';

export class ItemScreen extends BaseScreen {
  protected readonly loadedMarker = 'item-name';

  get name() { return this.id('item-name'); }
  get description() { return this.id('item-description'); }
  get price() { return this.id('item-price'); }
  get addToCart() { return this.id('item-add'); }
  get addedMessage() { return this.id('item-added'); }
  get back() { return this.id('item-back'); }
  size(size: Size) { return this.id(`item-size-${size.toLowerCase()}-btn`); }

  async choose(size: Size): Promise<void> {
    await this.size(size).tap();
  }

  async add(): Promise<void> {
    await this.addToCart.tap();
  }

  /** Android has a hardware Back button; iPhones do not, so we use the on-screen one. */
  async goBack(): Promise<void> {
    if (this.os === 'android') await this.screen.goBack();
    else await this.back.tap();
  }
}
