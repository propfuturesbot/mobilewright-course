// A type is a promise about what a value looks like
type Size = 'Small' | 'Medium' | 'Large';
type Drink = { id: number; name: string; price: number };

const extra = { Small: 0, Medium: 0.5, Large: 1 };

function priceOf(drink: Drink, size: Size): number {
  return drink.price + extra[size];
}

const latte: Drink = { id: 5, name: 'Latte', price: 4 };

console.log(priceOf(latte, 'Large'));
