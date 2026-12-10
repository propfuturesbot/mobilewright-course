// An object: named values that belong together
const latte = { id: 5, name: 'Latte', price: 4 };
console.log(latte.name, latte.price);

const london = { latitude: 51.5117, longitude: -0.124 };
console.log(london);

// An array: a list in order, counted from zero
const filters = ['Coffee', 'Tea', 'Bakery'];
console.log(filters[0], filters.length);

const ids = filters.map((f) => `menu-filter-${f.toLowerCase()}`);
console.log(ids);

// Pulling named values out of an object
const { latitude, longitude } = london;
console.log(latitude, longitude);

// That is exactly what ({ screen }) does in every test
const fixtures = { screen: 'the phone screen', device: 'a phone' };

function body({ screen }: { screen: string }) {
  console.log(`got ${screen}`);
}
body(fixtures);
