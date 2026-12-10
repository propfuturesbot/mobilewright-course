import { test, expect } from '@mobilewright/test';

test('shows the sign-in title', async ({ screen }) => {
  await expect(screen.getByTestId('login-title'))
    .toHaveText('Sign in to Brew Stop');
});

test('the Back button closes a drink',
  async ({ device, screen, platform }) => {
  test.skip(platform === 'ios', 'iPhones have no Back button');

  await device.openUrl('brewstop://item/5');
  await expect(screen.getByTestId('item-name')).toHaveText('Latte');
  await screen.goBack();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
});

test.fixme('the menu remembers the last search', async () => {
  // Not built in the app yet. fixme: known not to work, so the
  // runner skips it and the report says so.
});
