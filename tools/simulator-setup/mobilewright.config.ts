import { defineConfig } from 'mobilewright';

// One-time setup for a fresh iPhone simulator. Run it once per simulator:
//   npm run setup:ios-simulator
// It drives the iPhone's own Settings app, so it lives outside the test suite.
export default defineConfig({
  testDir: '.',
  testMatch: ['*.setup.ts'],
  platform: 'ios',
  deviceType: 'simulator',
  deviceName: /iPhone/,
  bundleId: 'com.apple.Preferences',
  timeout: 60_000,
  reporter: [['list']],
});
