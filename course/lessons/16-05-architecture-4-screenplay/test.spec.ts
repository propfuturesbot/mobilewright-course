import { test, expect } from '@mobilewright/test';
import type { Locator, Screen } from '@mobilewright/core';
import { users, type User } from '../../../src/data/users';
import { menu, priceOf, type Drink, type Size }
  from '../../../src/data/menu';

// A small Screenplay. Illustration: the framework does not use it.
type Os = 'ios' | 'android' | undefined;
type Task = { performAs(actor: Actor): Promise<void> };
type Question = { answeredBy(actor: Actor): Locator };

// The actor: who is using the app, and what they can use.
class Actor {
  constructor(
    readonly name: string,
    readonly screen: Screen,
    readonly os: Os,
  ) {}

  async attemptsTo(...tasks: Task[]) {
    for (const task of tasks) await task.performAs(this);
  }

  sees(question: Question) {
    return question.answeredBy(this);
  }
}

// Interactions: the smallest things an actor can do.
const Tap = (id: string): Task => ({
  performAs: (a) => a.screen.getByTestId(id).tap(),
});
const Fill = (id: string, value: string, mask = false): Task => ({
  performAs: (a) => a.screen.getByTestId(id).fill(value, { mask }),
});
const WaitFor = (id: string): Task => ({
  performAs: (a) =>
    a.screen.getByTestId(id).waitFor({ state: 'visible' }),
});
const ScrollTo = (id: string): Task => ({
  performAs: (a) =>
    a.screen.getByTestId(id).scrollIntoViewIfNeeded(),
});
const GoBack: Task = {
  performAs: (a) => a.os === 'android'
    ? a.screen.goBack()
    : a.screen.getByTestId('item-back').tap(),
};

// Tasks: business actions, built from interactions.
const SignIn = {
  as: (user: User): Task => ({
    performAs: (a) => a.attemptsTo(
      Fill('login-email', user.email),
      Fill('login-password', user.password, true),
      Tap('login-submit'),
      WaitFor('menu-title'),
    ),
  }),
};
const AddToCart = {
  the: (drink: Drink) => ({
    inSize: (size: Size): Task => ({
      performAs: (a) => a.attemptsTo(
        ScrollTo(`menu-item-${drink.id}`),
        Tap(`menu-item-${drink.id}`),
        Tap(`item-size-${size.toLowerCase()}`),
        Tap('item-add'),
        WaitFor('item-added'),
        GoBack,
        Tap('tab-cart'),
      ),
    }),
  }),
};

// Questions: what the actor can see on the screen.
const CartTotal: Question = {
  answeredBy: (a) => a.screen.getByTestId('cart-total'),
};
const CartLine = {
  of: (drink: Drink, size: Size): Question => ({
    answeredBy: (a) => a.screen.getByTestId(
      `cart-line-name-${drink.id}-${size.toLowerCase()}`),
  }),
};

test('signs in and adds a large latte to the cart',
  async ({ screen, platform }) => {
  const demo = new Actor('Demo', screen, platform);

  await demo.attemptsTo(
    SignIn.as(users.standard),
    AddToCart.the(menu.latte).inSize('Large'),
  );

  await expect(demo.sees(CartLine.of(menu.latte, 'Large')))
    .toHaveText(`Large ${menu.latte.name}`);
  await expect(demo.sees(CartTotal))
    .toHaveText(priceOf(menu.latte, 'Large'));
});
