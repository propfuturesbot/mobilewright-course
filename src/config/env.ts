/**
 * LAYER 1: CONFIG. The only file that reads environment variables.
 * Everything else imports `env`, so there is one place to see what can be configured.
 */
try {
  // Node 22 reads a local .env file with no extra package. In CI the values come from secrets.
  process.loadEnvFile('.env');
} catch {
  // No .env file is fine.
}

export type Target = 'local' | 'testingbot' | 'saucelabs' | 'mobilenext' | 'browserstack' | 'testmu';
const TARGETS: Target[] = ['local', 'testingbot', 'saucelabs', 'mobilenext', 'browserstack', 'testmu'];

const target = (process.env.MW_TARGET ?? 'local') as Target;
if (!TARGETS.includes(target)) {
  throw new Error(`MW_TARGET="${target}" is not valid. Use one of: ${TARGETS.join(', ')}`);
}

export const env = {
  /** Where the phones are: this machine, or a cloud provider. */
  target,
  ci: !!process.env.CI,
  /** Name shown in cloud dashboards and reports. */
  buildName: process.env.MW_BUILD ?? (process.env.GITHUB_RUN_ID ? `ci-${process.env.GITHUB_RUN_ID}` : 'local'),

  apps: {
    bundleId: process.env.APP_BUNDLE_ID ?? 'com.mwcourse.brewstop',
    android: process.env.ANDROID_APP ?? 'apps/BrewStop.apk',
    iosSimulator: process.env.IOS_SIM_APP ?? 'apps/BrewStop-sim.zip',
    /** A signed .ipa. Needed only for real iPhones in a cloud. Leave unset to skip them. */
    iosReal: process.env.IOS_IPA,
  },

  /** Test accounts. Defaults are the demo app's built-in test users. */
  users: {
    standard: {
      email: process.env.TEST_USER_EMAIL ?? 'demo@brewstop.app',
      password: process.env.TEST_USER_PASSWORD ?? 'coffee123',
      name: 'Demo',
    },
    locked: {
      email: process.env.LOCKED_USER_EMAIL ?? 'locked@brewstop.app',
      password: process.env.LOCKED_USER_PASSWORD ?? 'coffee123',
      name: 'Locked',
    },
  },

  reporting: {
    allure: process.env.ALLURE === '1',
    /** Set by the sharded CI jobs so the reports can be merged afterwards. */
    blob: process.env.MW_BLOB === '1',
  },
} as const;
