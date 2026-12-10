import { test, expect, users } from '../../src/fixtures';

test.describe('Sign in', () => {
  test('a customer signs in and sees the menu', { tag: ['@smoke'] }, async ({ auth, menuScreen }) => {
    await auth.signInThroughForm(users.standard);

    await expect(menuScreen.title).toHaveText(`Hi ${users.standard.name}, what would you like?`);
  });

  test('a wrong password shows an error and stays on the form', { tag: ['@regression'] }, async ({ loginScreen }) => {
    await loginScreen.signIn({ ...users.standard, password: 'not-the-password' });

    await expect(loginScreen.error).toHaveText('Wrong email or password');
    await expect(loginScreen.submit).toBeVisible();
  });

  test('a locked account cannot sign in', { tag: ['@regression'] }, async ({ loginScreen }) => {
    await loginScreen.signIn(users.locked);

    await expect(loginScreen.error).toHaveText('This account is locked');
  });

  test('the button stays off until both fields are filled', { tag: ['@regression'] }, async ({ loginScreen }) => {
    await expect(loginScreen.submit).toBeDisabled();

    await loginScreen.email.fill(users.standard.email);
    await expect(loginScreen.submit).toBeDisabled();

    await loginScreen.password.fill(users.standard.password, { mask: true });
    await expect(loginScreen.submit).toBeEnabled();
  });
});
