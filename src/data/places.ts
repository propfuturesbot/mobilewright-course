/** LAYER 3: TEST DATA. Places to put the phone, and the store the app should find there. */
export type Place = { latitude: number; longitude: number; nearestStore: string; nearestCity: string };

export const places = {
  tokyo: { latitude: 35.6595, longitude: 139.7005, nearestStore: 'Brew Stop Shibuya', nearestCity: 'Tokyo' },
  london: { latitude: 51.5117, longitude: -0.124, nearestStore: 'Brew Stop Covent Garden', nearestCity: 'London' },
  bengaluru: { latitude: 12.9784, longitude: 77.6408, nearestStore: 'Brew Stop Indiranagar', nearestCity: 'Bengaluru' },
  /** Reykjavik has no store. London is the closest. */
  reykjavik: { latitude: 64.1466, longitude: -21.9426, nearestStore: 'Brew Stop Covent Garden', nearestCity: 'London' },
} satisfies Record<string, Place>;
