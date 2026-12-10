export type Category = 'Coffee' | 'Tea' | 'Bakery';

export type MenuItem = {
  id: number;
  name: string;
  category: Category;
  price: number;
  description: string;
};

export type Store = {
  id: string;
  name: string;
  city: string;
  latitude: number;
  longitude: number;
};

const coffee = [
  'Espresso', 'Americano', 'Flat White', 'Cappuccino', 'Latte', 'Mocha', 'Macchiato', 'Cortado',
  'Cold Brew', 'Iced Latte', 'Affogato', 'Irish Coffee', 'Vanilla Latte', 'Caramel Latte',
  'Hazelnut Mocha', 'Nitro Cold Brew',
];
const tea = [
  'Masala Chai', 'Earl Grey', 'Green Tea', 'Matcha Latte', 'Peppermint Tea', 'Chamomile',
  'Iced Lemon Tea', 'Jasmine Tea', 'Oolong', 'Turmeric Latte', 'Hibiscus Cooler', 'London Fog',
];
const bakery = [
  'Butter Croissant', 'Almond Croissant', 'Blueberry Muffin', 'Banana Bread', 'Cinnamon Roll',
  'Chocolate Cookie', 'Oat Cookie', 'Cheese Danish', 'Lemon Loaf', 'Brownie', 'Bagel', 'Scone',
];

const build = (names: string[], category: Category, startId: number, basePrice: number): MenuItem[] =>
  names.map((name, i) => ({
    id: startId + i,
    name,
    category,
    // Prices are fixed by position so tests can assert exact totals.
    price: Number((basePrice + (i % 5) * 0.25).toFixed(2)),
    description: `Our ${name.toLowerCase()}, made fresh to order.`,
  }));

export const MENU: MenuItem[] = [
  ...build(coffee, 'Coffee', 1, 3.0),
  ...build(tea, 'Tea', 101, 2.5),
  ...build(bakery, 'Bakery', 201, 2.0),
];

export const STORES: Store[] = [
  { id: 'sfo', name: 'Brew Stop Market Street', city: 'San Francisco', latitude: 37.7749, longitude: -122.4194 },
  { id: 'nyc', name: 'Brew Stop Fifth Avenue', city: 'New York', latitude: 40.7128, longitude: -74.006 },
  { id: 'lon', name: 'Brew Stop Covent Garden', city: 'London', latitude: 51.5074, longitude: -0.1278 },
  { id: 'blr', name: 'Brew Stop Indiranagar', city: 'Bengaluru', latitude: 12.9716, longitude: 77.5946 },
  { id: 'tyo', name: 'Brew Stop Shibuya', city: 'Tokyo', latitude: 35.6762, longitude: 139.6503 },
  { id: 'syd', name: 'Brew Stop Circular Quay', city: 'Sydney', latitude: -33.8688, longitude: 151.2093 },
];

export const SIZES = ['Small', 'Medium', 'Large'] as const;
export type Size = (typeof SIZES)[number];

/** Extra charge for each size, added to the item's base price. */
export const SIZE_EXTRA: Record<Size, number> = { Small: 0, Medium: 0.5, Large: 1 };

/** The only accounts the demo app knows. These are test values, not real credentials. */
export const ACCOUNTS: Record<string, { password: string; name: string; locked?: boolean }> = {
  'demo@brewstop.app': { password: 'coffee123', name: 'Demo' },
  'locked@brewstop.app': { password: 'coffee123', name: 'Locked', locked: true },
};

export const money = (n: number) => `$${n.toFixed(2)}`;

/** Distance between two points on Earth in kilometres (haversine formula). */
export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
