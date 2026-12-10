// A function: a recipe with a name, run as often as you like
function priceOf(base: number, extra: number) {
  return base + extra;
}

console.log(priceOf(4, 1));
console.log(priceOf(3, 0.5));

// The same idea, written as a short arrow function
const money = (amount: number) => `$${amount.toFixed(2)}`;

console.log(money(priceOf(4, 1)));

// A tiny test runner: a name, and a function to run
function test(name: string, body: () => void) {
  console.log(`running: ${name}`);
  body();
}

test('a large latte costs $5.00', () => {
  console.log(money(priceOf(4, 1)));
});
