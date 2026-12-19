import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { ProductsPage } from '../Pages/ProductsPage';
import users from '../test-data/user.json';

test.describe('Products', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);
  });

  test('shows products after login', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.expectLoaded();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  });

  test('sorts products from price low to high', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.sortBy('lohi');

    const prices = await page.locator('[data-test="inventory-item-price"]').allTextContents();
    const values = prices.map(price => Number(price.replace('$', '')));
    expect(values).toEqual([...values].sort((a, b) => a - b));
  });

  test('adds and removes a product from the cart', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.addItemByName('Sauce Labs Backpack');
    await products.expectCartCount(1);
    await products.removeItemByName('Sauce Labs Backpack');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });
});