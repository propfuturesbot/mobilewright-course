import { test, expect } from '@mobilewright/test';

// A FAKE flaky test, built on purpose to show what a report
// does with one. Never write a real test like this.
test.describe.configure({ retries: 1 });

test('fails the first time, passes on a retry',
  async ({ screen }, testInfo) => {
  const title = testInfo.retry === 0
    ? 'Sign in to Coffee Shop'
    : 'Sign in to Brew Stop';

  await expect(screen.getByTestId('login-title'))
    .toHaveText(title);
});
