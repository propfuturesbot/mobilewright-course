import { test, expect } from '@mobilewright/test';

test('the app opens on the sign-in screen', async ({ screen }) => {
  await expect(screen.getByTestId('login-title'))
    .toHaveText('Sign in to Brew Stop');
});
