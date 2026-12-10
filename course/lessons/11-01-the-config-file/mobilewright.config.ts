import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: '.',
  testMatch: 'course/lessons/**/*.spec.ts',
  platform: 'ios',
  bundleId: 'com.mwcourse.brewstop',
  timeout: 60_000,
});
