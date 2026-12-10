/** LAYER 2: UTILS. Every deep link the app understands, in one place. */
const SCHEME = 'brewstop://';

export const links = {
  /** The sign-in form, signed out. */
  login: `${SCHEME}login`,
  /** Signed in as the demo user, on the menu. Skips the form. */
  signedIn: `${SCHEME}login?as=demo`,
  menu: `${SCHEME}menu`,
  item: (id: number) => `${SCHEME}item/${id}`,
  /** The cart. Pass item ids to start with those items in it (size Small). */
  cart: (itemIds: number[] = []) => (itemIds.length ? `${SCHEME}cart?add=${itemIds.join(',')}` : `${SCHEME}cart`),
  stores: `${SCHEME}stores`,
  settings: `${SCHEME}settings`,
  help: `${SCHEME}help`,
} as const;
