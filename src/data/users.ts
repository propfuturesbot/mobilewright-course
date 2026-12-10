/** LAYER 3: TEST DATA. Tests ask for a user by role, never by typing an email. */
import { env } from '../config/env';

export type User = { email: string; password: string; name: string };

export const users = {
  /** A normal customer who can sign in. */
  standard: env.users.standard as User,
  /** An account the app refuses to sign in. */
  locked: env.users.locked as User,
  /** A user that does not exist. */
  unknown: { email: 'nobody@brewstop.app', password: 'wrong-password', name: 'Nobody' } as User,
};
