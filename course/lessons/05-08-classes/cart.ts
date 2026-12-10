// A class: a blueprint for objects with data and actions
type Item = { name: string; price: number };

class Cart {
  customer: string;
  items: Item[] = [];

  constructor(customer: string) {
    this.customer = customer;
  }

  add(item: Item) {
    this.items.push(item);
  }

  total() {
    let sum = 0;
    for (const item of this.items) sum += item.price;
    return `$${sum.toFixed(2)}`;
  }
}

const cart = new Cart('Demo');
cart.add({ name: 'Latte', price: 5 });
cart.add({ name: 'Butter Croissant', price: 2 });
console.log(cart.customer, cart.items.length, cart.total());

const empty = new Cart('Tejasvi');
console.log(empty.customer, empty.items.length, empty.total());
