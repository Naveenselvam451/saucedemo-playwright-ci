import { expect, type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async enterInformation(firstName: string, lastName: string, postalCode: string) {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
    await this.page.locator('[data-test="continue"]').click();
  }

  async expectOverview() {
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
  }

  async finish() {
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectComplete() {
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(this.page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  }

  async continueWithoutName() {
    await this.page.locator('[data-test="continue"]').click();
  }

  async expectError(message: string) {
    await expect(this.page.locator('[data-test="error"]')).toContainText(message);
  }
}