import { defineConfig } from 'mobilewright';
import { env } from './src/config/env';
import { resolveTarget } from './src/config/targets';

// One suite, two phones, any device provider.
//   npm test                          both platforms on this machine
//   npm run test:smoke                the fast checks that run on every pull request
//   MW_TARGET=testingbot npm test     the same tests on cloud devices
const target = resolveTarget();

const reporters: [string, Record<string, unknown>?][] = env.reporting.blob
  ? [['blob']] // sharded CI jobs: reports are merged in a later job
  : [
      ['list'],
      ['html', { open: 'never' }],
      // JUnit XML is what CI dashboards and Datadog read.
      ['junit', { outputFile: 'test-results/junit.xml' }],
    ];
if (env.reporting.allure) {
  reporters.push(['allure-playwright', { resultsDir: 'allure-results', environmentInfo: { target: env.target, build: env.buildName } }]);
}

export default defineConfig({
  testDir: '.',
  testMatch: ['tests/**/*.spec.ts', 'course/lessons/**/*.spec.ts'],
  testIgnore: ['demo-app/**', 'node_modules/**'],

  bundleId: env.apps.bundleId,
  ...(target.driver ? { driver: target.driver as never } : {}),

  timeout: 60_000,
  expect: { timeout: target.expectTimeout },
  // A retry in CI separates "broken" from "flaky". Locally we want to see the first failure.
  retries: env.ci ? 1 : 0,
  workers: target.workers,
  fullyParallel: target.workers > 1,
  // A stray test.only must never reach the main branch.
  forbidOnly: env.ci,
  reporter: reporters as never,

  use: {
    actionTimeout: target.actionTimeout,
    screenshot: 'only-on-failure',
  },
  // On failure, save the screen's element tree next to the screenshot.
  viewTree: 'on-failure',

  projects: target.projects,
});
