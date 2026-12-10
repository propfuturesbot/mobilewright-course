import type { Drink, Size } from '../data/menu';
import { answerDialog, type DialogSeen } from '../utils/dialogs';
import { BaseScreen } from './base.screen';

export class CartScreen extends BaseScreen {
  protected readonly loadedMarker = 'cart-title';

  get emptyMessage() { return this.id('cart-empty'); }
  get total() { return this.id('cart-total'); }
  get placeOrder() { return this.id('cart-checkout'); }
  get clear() { return this.id('cart-clear'); }
  get orderTitle() { return this.id('order-title'); }
  get orderNumber() { return this.id('order-number'); }
  get orderDone() { return this.id('order-done'); }
  // A cart line is one drink in one size, so both are part of every line's test ID.
  private line(part: string, drink: Drink, size: Size) { return this.id(`cart-${part}-${drink.id}-${size.toLowerCase()}`); }
  lineName(drink: Drink, size: Size = 'Small') { return this.line('line-name', drink, size); }
  lineTotal(drink: Drink, size: Size = 'Small') { return this.line('line-total', drink, size); }
  quantity(drink: Drink, size: Size = 'Small') { return this.line('qty', drink, size); }

  async increase(drink: Drink, size: Size = 'Small'): Promise<void> {
    await this.line('plus', drink, size).tap();
  }

  async decrease(drink: Drink, size: Size = 'Small'): Promise<void> {
    await this.line('minus', drink, size).tap();
  }

  /** Taps "Place order" and answers the confirmation. Returns what the dialog said. */
  async placeOrderAnd(answer: 'accept' | 'dismiss'): Promise<DialogSeen> {
    return answerDialog(this.screen, () => this.placeOrder.tap(), answer);
  }

  /** Taps "Done" on the order confirmation, back to the cart. */
  async done(): Promise<void> {
    await this.orderDone.tap();
    await this.expectLoaded();
  }

  async clearAnd(answer: 'accept' | 'dismiss'): Promise<DialogSeen> {
    return answerDialog(this.screen, () => this.clear.tap(), answer);
  }
}
