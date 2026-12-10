// order.ts: uses the menu without copying it
import { latte, espresso, money } from './menu';

console.log(`${latte.name}: ${money(latte.price)}`);
console.log(`${espresso.name}: ${money(espresso.price)}`);
