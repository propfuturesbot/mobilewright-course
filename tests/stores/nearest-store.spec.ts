import { test, expect, links, places, answerPermissionPrompts } from '../../src/fixtures';

test.describe('Nearest store', () => {
  // Known issue, 2026-12-09: on a local Android 16 (API 36) emulator, Mobilewright 1.0.1's
  // setGeolocation reports success but the app never receives a location. Tracked in
  // docs/VERIFIED.md. Remove this line once it passes on Android.
  test.fixme(({ os }) => os === 'android', 'setGeolocation does not reach the app on the local Android emulator');

  test.afterEach(async ({ device }) => {
    // Give the phone its real location back so the next test is not affected.
    await device.setGeolocation(null);
  });

  for (const [name, place] of Object.entries(places)) {
    test(`a customer in ${name} is sent to ${place.nearestStore}`, { tag: name === 'tokyo' ? ['@smoke'] : ['@regression'] }, async ({ navigator, device, screen, storesScreen }) => {
      // Set the location BEFORE opening the screen that reads it.
      await device.setGeolocation({ latitude: place.latitude, longitude: place.longitude });
      answerPermissionPrompts(screen, 'accept');

      await navigator.open(links.stores);
      await storesScreen.findNearestStore();

      await expect(storesScreen.nearestName).toHaveText(place.nearestStore);
      await expect(storesScreen.nearestCity).toHaveText(place.nearestCity);
    });
  }
});
