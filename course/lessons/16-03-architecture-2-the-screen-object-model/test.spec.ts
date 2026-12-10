import { test, expect } from '@mobilewright/test';
import type { Screen } from '@mobilewright/core';

type Os = 'ios' | 'android' | undefined;

// Every screen object finds things the same way: by test ID.
class ScreenObject {
  constructor(
    protected readonly screen: Screen,
    protected readonly os: Os,
  ) {}

  protected id(testId: string) {
    return this.screen.getByTestId(testId);
  }
}

class LoginScreen extends ScreenObject {
  get email() { return this.id('login-email'); }
  get password() { return this.id('login-password'); }
  get submit() { return this.id('login-submit'); }

  async signIn(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password, { mask: true });
    await this.submit.tap();
  }
}

class MenuScreen extends ScreenObject {
  get title() { return this.id('menu-title'); }
  item(id: number) { return this.id(`menu-item-${id}`); }

  async openItem(id: number) {
    await this.id('menu-spinner').waitFor({ state: 'hidden' });
    await this.item(id).scrollIntoViewIfNeeded();
    await this.item(id).tap();
  }
}

class ItemScreen extends ScreenObject {
  get addedMessage() { return this.id('item-added'); }

  async choose(size: string) {
    await this.id(`item-size-${size.toLowerCase()}`).tap();
  }

  async add() {
    await this.id('item-add').tap();
  }

  async goBack() {
    if (this.os === 'android') await this.screen.goBack();
    else await this.id('item-back').tap();
  }
}

class CartScreen extends ScreenObject {
  get total() { return this.id('cart-total'); }
  lineName(id: number, size: string) {
    return this.id(`cart-line-name-${id}-${size.toLowerCase()}`);
  }
}

test('signs in and adds a large latte to the cart',
  async ({ screen, platform }) => {
  const login = new LoginScreen(screen, platform);
  const menu = new MenuScreen(screen, platform);
  const item = new ItemScreen(screen, platform);
  const cart = new CartScreen(screen, platform);

  await login.signIn('demo@brewstop.app', 'coffee123');
  await expect(menu.title).toBeVisible();

  await menu.openItem(5);
  await item.choose('Large');
  await item.add();
  await expect(item.addedMessage)
    .toHaveText('Added Large Latte to your cart');
  await item.goBack();

  await screen.getByTestId('tab-cart').tap();
  await expect(cart.lineName(5, 'Large')).toHaveText('Large Latte');
  await expect(cart.total).toHaveText('$5.00');
});
