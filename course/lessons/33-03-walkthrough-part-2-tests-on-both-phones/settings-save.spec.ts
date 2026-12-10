import {
  test,
  expect,
  links,
} from '../../../src/fixtures';

// SET-003 in docs/scenarios/settings.md
test.describe('Settings', () => {
  test(
    'save name stays off until the name changes',
    { tag: ['@regression'] },
    async ({ navigator, settingsScreen }) => {
      await navigator.open(links.settings);
      await settingsScreen.expectLoaded();
      await expect(settingsScreen.saveName).toBeDisabled();

      await settingsScreen.displayName.fill('Asha');
      await expect(settingsScreen.saveName).toBeEnabled();

      await settingsScreen.displayName.fill('   ');
      await expect(settingsScreen.saveName).toBeDisabled();
    },
  );
});
