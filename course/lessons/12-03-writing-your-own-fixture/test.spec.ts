import { test as base, expect } from '@mobilewright/test';
import type { Screen } from '@mobilewright/core';

type MyFixtures = {
  /** The screen, already signed in as Demo and on the menu. */
  signedIn: Screen;
};

const test = base.extend<MyFixtures>({
  signedIn: async ({ device, screen }, use) => {
    // Setup: everything before use() runs before the test.
    await device.openUrl('brewstop://login?as=demo');
    const open = screen.getByRole('button', { name: 'Open' })
      .first();
    if (await open.isVisible({ timeout: 2_000 })) await open.tap();
    await expect(screen.getByTestId('menu-title')).toBeVisible();

    await use(screen);
    // Teardown: anything here runs after the test, pass or fail.
  },
});

test('search narrows the menu', async ({ signedIn }) => {
  await signedIn.getByTestId('menu-search').fill('latte');
  await expect(signedIn.getByTestId('menu-count'))
    .toHaveText('6 items');
});

test('the tea filter shows only tea', async ({ signedIn }) => {
  await signedIn.getByTestId('menu-filter-tea').tap();
  await expect(signedIn.getByTestId('menu-count'))
    .toHaveText('12 items');
});

test('a test that does not ask for it starts signed out',
  async ({ screen }) => {
  await expect(screen.getByTestId('login-title')).toBeVisible();
});
