import { test, expect } from '../../src/fixtures';

// First-launch behaviour needs an app with no saved data. `app.clearData()` gives us
// that on Android and on iPhone simulators. It cannot work on a real iPhone, so the
// test is skipped there instead of failing.
test.describe('First launch', () => {
  test.skip(({ os, deviceType }) => os === 'ios' && deviceType === 'real', 'Real iPhones cannot clear app data');

  test('the welcome banner shows once, then never again', { tag: ['@regression'] }, async ({ app, device, loginScreen }) => {
    await app.clearData();
    await device.launchApp(app.bundleId);

    await expect(loginScreen.welcomeBanner).toBeVisible();
    await loginScreen.welcomeDismiss.tap();
    await expect(loginScreen.welcomeBanner).toBeHidden();

    await device.terminateApp(app.bundleId);
    await device.launchApp(app.bundleId);
    await loginScreen.expectLoaded();
    await expect(loginScreen.welcomeBanner).toBeHidden();
  });
});
