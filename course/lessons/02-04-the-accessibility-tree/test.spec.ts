import { test, expect } from '@mobilewright/test';

// The Sign in button, as each phone describes it:
// iOS      button  label "Sign in"  identifier  "login-submit"
// Android  button  label "Sign in"  resource-id "login-submit"

test('one button, found through the tree', async ({ screen }) => {
  const byId = screen.getByTestId('login-submit');
  const byRole = screen.getByRole('button', { name: 'Sign in' });

  await expect(byId).toBeVisible();
  await expect(byRole).toBeDisabled();

  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });

  await expect(byId).toBeEnabled();
  await expect(byRole).toBeEnabled();
});
