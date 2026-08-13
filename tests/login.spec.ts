import { expect, test } from '@playwright/test';

test('standard user can sign in and view the inventory', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
