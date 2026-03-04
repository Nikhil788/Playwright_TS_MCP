import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';

test.describe('Sauce Demo - Full E2E Flow', () => {
  test('successful login with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
    await login.loginAndExpectSuccess();
    
    const inventory = new InventoryPage(page);
    expect(await inventory.isInventoryDisplayed()).toBeTruthy();
  });

  test('login fails with invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('invalid_user', 'wrong_password');
    await login.loginAndExpectFailure();
    
    expect(await login.isErrorDisplayed()).toBeTruthy();
  });

  test('add item to cart and verify badge count', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
    
    const inventory = new InventoryPage(page);
    await inventory.addItemToCart('sauce-labs-backpack');
    
    const badgeCount = await inventory.getCartBadgeCount();
    expect(badgeCount).toBe('1');
  });

  test('add multiple items and view cart', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
    
    const inventory = new InventoryPage(page);
    await inventory.addItemToCart('sauce-labs-backpack');
    await inventory.addItemToCart('sauce-labs-bolt-t-shirt');
    await inventory.goToCart();
    
    const cart = new CartPage(page);
    const cartCount = await cart.getCartItemCount();
    expect(cartCount).toBe(2);
  });

  test('complete full checkout flow', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
    
    const inventory = new InventoryPage(page);
    await inventory.addItemToCart('sauce-labs-backpack');
    await inventory.goToCart();
    
    const cart = new CartPage(page);
    await cart.checkout();
    
    const checkout = new CheckoutPage(page);
    await checkout.fillCheckoutInfo('John', 'Doe', '12345');
    await checkout.clickContinue();
    await checkout.clickFinish();
    
    const successMsg = await checkout.getSuccessMessage();
    expect(successMsg).toContain('Thank you');
  });

  test('remove item from cart', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
    
    const inventory = new InventoryPage(page);
    await inventory.addItemToCart('sauce-labs-backpack');
    await inventory.goToCart();
    
    const cart = new CartPage(page);
    let cartCount = await cart.getCartItemCount();
    expect(cartCount).toBe(1);
    
    await page.click('[data-test="remove-sauce-labs-backpack"]');
    cartCount = await cart.getCartItemCount();
    expect(cartCount).toBe(0);
  });
})