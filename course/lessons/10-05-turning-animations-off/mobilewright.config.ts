import { defineConfig } from 'mobilewright';

export default defineConfig({
  testMatch: 'course/lessons/**/*.spec.ts',
  bundleId: 'com.mwcourse.brewstop',
  use: { screenshot: 'only-on-failure', animations: 'off' },
  projects: [
    { name: 'ios', use: {
      platform: 'ios', deviceName: /iPhone/,
      installApps: 'apps/BrewStop-sim.zip' } },
    { name: 'android', use: {
      platform: 'android',
      installApps: 'apps/BrewStop.apk' } },
  ],
});
