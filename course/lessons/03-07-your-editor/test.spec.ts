import { test, expect } from '@mobilewright/test';

test('opens on the sign-in screen', async ({ screen }) => {
  await expect(screen.getByTestId('login-title'))
    .toHaveText('Sign in to Brew Stop');
});
