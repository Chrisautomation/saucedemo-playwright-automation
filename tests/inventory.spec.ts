import { expect, test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { products } from './data/test-data';
import { loginAsStandardUser } from './helpers/session';

test.describe('Product inventory', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('catalog displays all six products', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await expect(inventoryPage.inventoryItems).toHaveCount(6);
    await expect(inventoryPage.itemNames).toHaveCount(6);
    await expect(inventoryPage.itemPrices).toHaveCount(6);
  });

  test('products can be sorted from lowest to highest price', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.selectSort('lohi');

    expect(await inventoryPage.getProductPrices()).toEqual([7.99, 9.99, 15.99, 15.99, 29.99, 49.99]);
  });

  test('products can be sorted by name from Z to A', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.selectSort('za');

    expect(await inventoryPage.getProductNames()).toEqual([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);
  });

  test('product detail preserves the selected product name and price', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.openProduct(products.backpack.name);

    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(products.backpack.name);
    await expect(page.getByTestId('inventory-item-price')).toHaveText(products.backpack.price);
  });
});
