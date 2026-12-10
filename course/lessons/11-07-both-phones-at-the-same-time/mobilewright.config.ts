import { defineConfig } from 'mobilewright';

export default defineConfig({
  testMatch: 'course/lessons/**/*.spec.ts',
  bundleId: 'com.mwcourse.brewstop',
  workers: 2,
  projects: [
    { name: 'ios', use: {
      platform: 'ios', deviceName: /iPhone/,
      installApps: 'apps/BrewStop-sim.zip' } },
    { name: 'android', use: {
      platform: 'android',
      installApps: 'apps/BrewStop.apk' } },
  ],
});
