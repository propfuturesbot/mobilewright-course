import { defineConfig } from '@playwright/test';

// The browser half of lesson 14.6. Run it with:
//   npx playwright test --config course/lessons/14-06-one-spec-for-browser-and-phone/playwright.config.ts
// Mobilewright's own config only picks up *.spec.ts, so this file never runs on a phone.
export default defineConfig({
  testDir: '.',
  testMatch: '*.pw.ts',
  use: { browserName: 'chromium' },
});
