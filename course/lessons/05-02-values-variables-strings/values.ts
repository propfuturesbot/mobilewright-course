// A drink from the Brew Stop menu
const shop = 'Brew Stop';
const drink = 'Latte';
let price = 4;

console.log(shop, drink, price);

// The customer picks Large: one dollar more
price = price + 1;
console.log(price);

// Template strings: text with values inside
const message = `Added Large ${drink} to your cart`;
const total = `$${price.toFixed(2)}`;
const testId = `menu-item-${5}`;

console.log(message);
console.log(total);
console.log(testId);
