import { expect, type Page } from '@playwright/test';

export class ProductsPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Products');
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.page.locator('[data-test="product-sort-container"]').selectOption(value);
  }

  async addItemByName(name: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: name })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  async expectCartCount(count: number) {
    await expect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveText(String(count));
  }

  async removeItemByName(name: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: name })
      .getByRole('button', { name: 'Remove' })
      .click();
  }
}