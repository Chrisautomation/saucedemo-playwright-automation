import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { customer, products } from './data/test-data';
import { loginAsStandardUser } from './helpers/session';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await inventoryPage.addProductToCart(products.backpack.addToCartTestId);
    await inventoryPage.openCart();
    await cartPage.startCheckout();
  });

  test('first name is required', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.lastNameInput.fill(customer.lastName);
    await checkoutPage.postalCodeInput.fill(customer.postalCode);
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
  });

  test('postal code is required', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.firstNameInput.fill(customer.firstName);
    await checkoutPage.lastNameInput.fill(customer.lastName);
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required');
  });

  test('canceling from the order overview returns to inventory and preserves the cart', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.enterCustomerInformation(
      customer.firstName,
      customer.lastName,
      customer.postalCode,
    );
    await checkoutPage.continueToOverview();
    await checkoutPage.cancelButton.click();

    await expect(page).toHaveURL(/inventory\.html/);
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('user can complete an order with verified totals', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.enterCustomerInformation(
      customer.firstName,
      customer.lastName,
      customer.postalCode,
    );
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(products.backpack.name);
    await expect(page.getByTestId('inventory-item-price')).toHaveText(products.backpack.price);
    await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99');
    await expect(checkoutPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutPage.total).toHaveText('Total: $32.39');

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('complete-text')).toContainText('Your order has been dispatched');
  });
});
