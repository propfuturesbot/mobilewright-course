/**
 * LAYER 1: CONFIG. Turns "where are the phones?" (env.target) into a driver and a
 * list of projects. Tests never know which one is in use. Changing the target is
 * like changing the SIM card: same phone, same tests, different network.
 *
 *   MW_TARGET=local        simulators and emulators on this machine (default)
 *   MW_TARGET=testingbot   TestingBot: emulators, simulators and real devices
 *   MW_TARGET=saucelabs    Sauce Labs real devices (Enterprise plan)
 *   MW_TARGET=mobilenext   Mobile Next Cloud real devices
 *   MW_TARGET=browserstack BrowserStack App Automate real devices
 *   MW_TARGET=testmu       TestMu AI real devices
 */
import { env } from './env';

type Use = {
  platform: 'ios' | 'android';
  deviceType?: 'simulator' | 'emulator' | 'real';
  deviceName?: RegExp;
  osVersion?: string;
  installApps?: string;
  /** Set per project when the Android package and the iOS bundle ID differ. */
  bundleId?: string;
};
export type Project = { name: 'ios' | 'android'; use: Use };

export type ResolvedTarget = {
  /** Undefined means Mobilewright's default local driver. */
  driver?: unknown;
  projects: Project[];
  /** Cloud devices are slower to answer than a local simulator. */
  actionTimeout: number;
  expectTimeout: number;
  workers: number;
};

/** Loads a provider's package only when that provider is chosen. */
function load<T>(pkg: string): T {
  try {
    return require(pkg) as T;
  } catch {
    throw new Error(
      `MW_TARGET=${env.target} needs the "${pkg}" package. Install it with: npm i -D ${pkg}\n` +
        `If npm reports a peer-dependency conflict, that driver does not support this Mobilewright version yet. See docs/CLOUD.md.`,
    );
  }
}

function need(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`MW_TARGET=${env.target} needs the ${name} environment variable. See .env.example.`);
  return value;
}

/** Real iPhones need a signed .ipa. Without one, real-device clouds run Android only. */
function realDeviceProjects(android: Use, ios: Use): Project[] {
  const projects: Project[] = [{ name: 'android', use: { ...android, installApps: env.apps.android } }];
  if (env.apps.iosReal) projects.push({ name: 'ios', use: { ...ios, installApps: env.apps.iosReal } });
  return projects;
}

export function resolveTarget(): ResolvedTarget {
  const cloud = { actionTimeout: 30_000, expectTimeout: 30_000, workers: Number(process.env.MW_WORKERS ?? 2) };

  switch (env.target) {
    case 'local':
      return {
        projects: [
          { name: 'ios', use: { platform: 'ios', deviceType: 'simulator', deviceName: /iPhone/, installApps: env.apps.iosSimulator } },
          { name: 'android', use: { platform: 'android', deviceType: 'emulator', installApps: env.apps.android } },
        ],
        actionTimeout: 5_000,
        expectTimeout: 5_000,
        // One worker per phone: with one worker the second platform
        // never gets a device (docs/VERIFIED.md, issue 10).
        workers: Number(process.env.MW_WORKERS ?? 2),
      };

    case 'testingbot': {
      need('TESTINGBOT_KEY');
      need('TESTINGBOT_SECRET');
      const { TestingBotDriver } = load<typeof import('@testingbot/mobilewright-driver')>('@testingbot/mobilewright-driver');
      return {
        ...cloud,
        driver: new TestingBotDriver({
          apps: {
            android: env.apps.android,
            'ios-simulator': env.apps.iosSimulator,
            ...(env.apps.iosReal ? { 'ios-real': env.apps.iosReal } : {}),
          },
          build: env.buildName,
        }),
        // TestingBot has simulators, so the iOS half needs no signed .ipa.
        projects: [
          { name: 'android', use: { platform: 'android', deviceType: 'emulator' } },
          { name: 'ios', use: { platform: 'ios', deviceType: 'simulator' } },
        ],
      };
    }

    case 'saucelabs': {
      need('SAUCE_USERNAME');
      need('SAUCE_ACCESS_KEY');
      const { sauceLabsDriver } = load<typeof import('@saucelabs/mobilewright-driver')>('@saucelabs/mobilewright-driver');
      return {
        ...cloud,
        driver: sauceLabsDriver({ build: env.buildName }),
        projects: realDeviceProjects(
          { platform: 'android', deviceType: 'real', deviceName: /Google_Pixel(?!.*Fold)/, osVersion: '>=13' },
          { platform: 'ios', deviceType: 'real', deviceName: /iPhone/, osVersion: '>=17' },
        ),
      };
    }

    case 'mobilenext': {
      need('MOBILENEXT_API_KEY');
      const { MobileNextDriver } = load<typeof import('@mobilewright/driver-mobilenext')>('@mobilewright/driver-mobilenext');
      return {
        ...cloud,
        driver: new MobileNextDriver(),
        projects: realDeviceProjects(
          { platform: 'android', deviceType: 'real' },
          { platform: 'ios', deviceType: 'real', osVersion: '>=17' },
        ),
      };
    }

    case 'browserstack': {
      need('BROWSERSTACK_USERNAME');
      need('BROWSERSTACK_ACCESS_KEY');
      // Not a dependency of this repo yet: see docs/CLOUD.md for why.
      const { browserStackDriver } = load<{ browserStackDriver: (o: { app: string; project: string }) => unknown }>(
        '@browserstack/mobilewright',
      );
      const onIos = process.env.BROWSERSTACK_PLATFORM === 'ios';
      return {
        ...cloud,
        // BrowserStack takes one app per run, so pick the platform with BROWSERSTACK_PLATFORM.
        driver: browserStackDriver({ app: onIos ? need('IOS_IPA') : env.apps.android, project: 'Brew Stop' }),
        projects: onIos
          ? [{ name: 'ios', use: { platform: 'ios', deviceType: 'real', deviceName: /iPhone/, osVersion: '>=17' } }]
          : [{ name: 'android', use: { platform: 'android', deviceType: 'real', deviceName: /Google Pixel 8\b/ } }],
      };
    }

    case 'testmu': {
      need('TESTMU_USERNAME');
      need('TESTMU_ACCESS_KEY');
      const { testMuDriver } = load<{ testMuDriver: (o: { apps: Record<string, string>; build: string }) => unknown }>(
        '@testmuai/mobilewright',
      );
      // TestMu wants apps uploaded first; it gives back an lt:// address for each.
      const apps: Record<string, string> = { android: need('TESTMU_ANDROID_APP') };
      if (process.env.TESTMU_IOS_APP) apps.ios = process.env.TESTMU_IOS_APP;
      return {
        ...cloud,
        driver: testMuDriver({ apps, build: env.buildName }),
        projects: [
          { name: 'android' as const, use: { platform: 'android' as const, deviceType: 'real' as const } },
          ...(apps.ios ? [{ name: 'ios' as const, use: { platform: 'ios' as const, deviceType: 'real' as const } }] : []),
        ],
      };
    }
  }
}
