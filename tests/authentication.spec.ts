import { expect, test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { users } from './data/test-data';

test.describe('Authentication and session protection', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('standard user can sign in and view the inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('locked-out user sees a clear error and cannot sign in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toContainText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('username is required', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.passwordInput.fill(users.standard.password);
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toContainText('Epic sadface: Username is required');
  });

  test('password is required', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.usernameInput.fill(users.standard.username);
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toContainText('Epic sadface: Password is required');
  });

  test('protected inventory remains unavailable after logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.logout();
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
    await expect(loginPage.errorMessage).toContainText(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );
  });
});
