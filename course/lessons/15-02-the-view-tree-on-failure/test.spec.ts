import { test, expect } from '@mobilewright/test';

// On failure, attach the screen's element tree to the report.
test.use({ viewTree: 'on-failure' });

test('the menu greets the demo user',
  async ({ device, screen }) => {
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();

  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
});
