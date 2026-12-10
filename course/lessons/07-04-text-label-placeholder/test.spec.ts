import { test, expect } from '@mobilewright/test';

test('signs in with labels and checks text', async ({ screen }) => {
  await expect(screen.getByText('Sign in to Brew Stop'))
    .toBeVisible();
  await expect(screen.getByText('demo account', { exact: false }))
    .toBeVisible();

  await screen.getByLabel('Email').fill('demo@brewstop.app');
  await screen.getByLabel('Password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  await expect(screen.getByText(/^Hi Demo/)).toBeVisible();
});

test('searches the menu by placeholder', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();

  await screen.getByPlaceholder('Search drinks and bakes')
    .fill('pizza');
  await expect(screen.getByText('Nothing matches your search'))
    .toBeVisible();
});
