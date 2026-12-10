/** LAYER 3: TEST DATA. Known menu items and prices, so tests never contain magic numbers. */
export type Size = 'Small' | 'Medium' | 'Large';
export type Drink = { id: number; name: string; price: number };

export const menu = {
  espresso: { id: 1, name: 'Espresso', price: 3.0 },
  latte: { id: 5, name: 'Latte', price: 4.0 },
  masalaChai: { id: 101, name: 'Masala Chai', price: 2.5 },
  butterCroissant: { id: 201, name: 'Butter Croissant', price: 2.0 },
  /** The last item in the list. Reaching it needs scrolling. */
  scone: { id: 212, name: 'Scone', price: 2.25 },
} satisfies Record<string, Drink>;

export const sizeExtra: Record<Size, number> = { Small: 0, Medium: 0.5, Large: 1 };

export const counts = { all: 40, coffee: 16, tea: 12, bakery: 12 };

/** Formats money the way the app shows it. */
export const money = (amount: number) => `$${amount.toFixed(2)}`;

/** The price the app should show for a drink in a size, times a quantity. */
export const priceOf = (drink: Drink, size: Size = 'Small', quantity = 1) => money((drink.price + sizeExtra[size]) * quantity);
