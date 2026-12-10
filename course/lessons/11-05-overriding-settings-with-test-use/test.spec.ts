import { test, expect } from '@mobilewright/test';

test.use({ screenshot: 'on' });

test('shows the sign-in screen', async ({ screen }) => {
  await expect(screen.getByTestId('login-title'))
    .toHaveText('Sign in to Brew Stop');
});

test.describe('the sign-in button', () => {
  test.use({ viewTree: 'on-failure' });
  test('starts switched off', async ({ screen }) => {
    await expect(screen.getByTestId('login-submit')).toBeDisabled();
  });
});
