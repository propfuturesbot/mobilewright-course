import { test, expect } from '@mobilewright/test';

// Needs a foldable emulator, booted by hand. Run it with:
//   FOLDABLE=1 npx mobilewright test <this file> --project=android
test.skip(({ platform }) =>
  !process.env.FOLDABLE || platform === 'ios',
  'Needs a foldable Android emulator');
test.use({ deviceName: /Fold/ });

test.afterEach(async ({ device }) => {
  // Like orientation, the hinge stays where we left it.
  await device.setFoldState('open');
});

test('the menu works folded and unfolded',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  await expect(screen.getByTestId('menu-title')).toBeVisible();

  await device.setFoldState('folded');
  // Android locks the outer screen: wait for it, swipe up.
  await expect(screen.getByText('Swipe up to continue'))
    .toBeVisible();
  await screen.swipe('up', { distance: 500 });
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  const folded = await device.screenSize();

  await device.setFoldState('open');
  await expect(screen.getByTestId('menu-search')).toBeVisible();
  const open = await device.screenSize();
  expect(open.width).toBeGreaterThan(folded.width);
});
