import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { products } from './data/test-data';
import { loginAsStandardUser } from './helpers/session';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('selected product appears in the cart with the correct price', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(products.backpack.addToCartTestId);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();

    const backpack = cartPage.itemByName(products.backpack.name);
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(backpack.getByTestId('inventory-item-name')).toHaveText(products.backpack.name);
    await expect(backpack.getByTestId('inventory-item-price')).toHaveText(products.backpack.price);
  });

  test('removing one of two products updates the badge and cart contents', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(products.backpack.addToCartTestId);
    await inventoryPage.addProductToCart(products.bikeLight.addToCartTestId);
    await inventoryPage.openCart();
    await cartPage.removeProduct(products.bikeLight.removeTestId);

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.itemByName(products.backpack.name)).toBeVisible();
    await expect(cartPage.itemByName(products.bikeLight.name)).toHaveCount(0);
  });
});
