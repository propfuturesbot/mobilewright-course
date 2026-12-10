/** LAYER 2: UTILS. Small helpers with no knowledge of the app under test. */
export type Platform = 'ios' | 'android';

/** Pick a value by platform. Keeps `if (ios) … else …` out of tests and screens. */
export function byPlatform<T>(os: Platform, choices: { ios: T; android: T }): T {
  return choices[os];
}
