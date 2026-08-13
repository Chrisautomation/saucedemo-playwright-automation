import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  itemByName(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }

  async removeProduct(productTestId: string): Promise<void> {
    await this.page.getByTestId(productTestId).click();
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
