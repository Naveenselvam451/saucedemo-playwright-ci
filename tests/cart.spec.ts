import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { ProductsPage } from '../Pages/ProductsPage';
import { CartPage } from '../Pages/CartPage';
import users from '../test-data/user.json';

test('cart shows selected product and can continue shopping', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);

  const products = new ProductsPage(page);
  await products.addItemByName('Sauce Labs Bike Light');
  await products.openCart();

  const cart = new CartPage(page);
  await cart.expectLoaded();
  await cart.expectItem('Sauce Labs Bike Light');
  await cart.continueShopping();
  await products.expectLoaded();
});