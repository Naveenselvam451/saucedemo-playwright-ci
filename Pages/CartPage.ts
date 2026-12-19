import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Your Cart');
  }

  async expectItem(name: string) {
    await expect(this.page.locator('[data-test="inventory-item-name"]', { hasText: name })).toBeVisible();
  }

  async removeItem(name: string) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: name })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }

  async continueShopping() {
    await this.page.locator('[data-test="continue-shopping"]').click();
  }
}