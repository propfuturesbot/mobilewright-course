// menu.ts: the drinks, written down in one place
export const latte = { id: 5, name: 'Latte', price: 4 };
export const espresso = { id: 1, name: 'Espresso', price: 3 };

export const money = (amount: number) => `$${amount.toFixed(2)}`;

// No export: only this file can use it
const recipe = 'two shots and steamed milk';
console.log(`menu.ts loaded (${recipe})`);
