import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { ProductsPage } from '../Pages/ProductsPage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import users from '../test-data/user.json';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);
  });

  test('completes checkout for a cart item', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.addItemByName('Sauce Labs Bolt T-Shirt');
    await products.openCart();

    const cart = new CartPage(page);
    await cart.checkout();

    const checkout = new CheckoutPage(page);
    await checkout.enterInformation('Naveen', 'Tester', '560001');
    await checkout.expectOverview();
    await checkout.finish();
    await checkout.expectComplete();
  });

  test('validates checkout customer information', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.addItemByName('Sauce Labs Backpack');
    await products.openCart();

    const cart = new CartPage(page);
    await cart.checkout();

    const checkout = new CheckoutPage(page);
    await checkout.continueWithoutName();
    await checkout.expectError('First Name is required');
  });
});