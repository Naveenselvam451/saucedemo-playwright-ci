import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import users from '../test-data/user.json';

test.describe('Login', () => {
  test('logs in with a valid user', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);

    await page.locator('[data-test="title"]').waitFor();
  });

  test('shows an error for a locked-out user', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.locked.username, users.locked.password);
    await login.expectLoginError('Sorry, this user has been locked out');
  });

  test('shows an error when credentials are missing', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await page.getByRole('button', { name: 'Login' }).click();
    await login.expectLoginError('Username is required');
  });
});