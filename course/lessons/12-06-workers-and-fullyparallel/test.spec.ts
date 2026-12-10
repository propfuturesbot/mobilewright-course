import { test, expect } from '@mobilewright/test';

// The tests in this file may run at the same time, on different
// workers. Each worker still needs a phone of its own.
test.describe.configure({ mode: 'parallel' });

test('shows the sign-in title', async ({ screen }) => {
  await expect(screen.getByTestId('login-title'))
    .toHaveText('Sign in to Brew Stop');
});

test('the sign-in button starts switched off',
  async ({ screen }) => {
  await expect(screen.getByTestId('login-submit')).toBeDisabled();
});

test('a wrong password shows an error', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('not-my-password', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('login-error'))
    .toHaveText('Wrong email or password');
});
