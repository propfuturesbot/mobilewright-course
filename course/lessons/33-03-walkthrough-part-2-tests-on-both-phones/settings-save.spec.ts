import {
  test,
  expect,
  links,
  users,
} from '../../../src/fixtures';

// SET-003 in docs/scenarios/settings.md
test.describe('Settings', () => {
  test(
    'save name waits for a new name',
    { tag: ['@regression'] },
    async ({ navigator, settingsScreen }) => {
      const current = users.standard.name;
      await navigator.open(links.settings);
      await settingsScreen.expectLoaded();
      // toHaveValue, not toHaveText: iOS reports the label.
      await expect(settingsScreen.displayName).toHaveValue(current);
      await expect(settingsScreen.saveName).toBeDisabled();

      await settingsScreen.displayName.clear();
      await expect(settingsScreen.saveName).toBeDisabled();

      await settingsScreen.displayName.fill('   ');
      await expect(settingsScreen.saveName).toBeDisabled();

      await settingsScreen.displayName.fill(`  ${current}  `);
      await expect(settingsScreen.saveName).toBeDisabled();

      await settingsScreen.displayName.fill('Asha');
      await expect(settingsScreen.saveName).toBeEnabled();
    },
  );
});
