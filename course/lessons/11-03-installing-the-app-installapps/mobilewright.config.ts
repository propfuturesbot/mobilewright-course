import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: '.',
  testMatch: 'course/lessons/**/*.spec.ts',
  platform: 'ios',
  deviceType: 'simulator',
  deviceName: /iPhone/,
  osVersion: '27',
  installApps: 'apps/BrewStop-sim.zip',
  bundleId: 'com.mwcourse.brewstop',
  timeout: 60_000,
});
