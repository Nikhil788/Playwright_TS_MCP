import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class CartPage extends BasePage {
  readonly cartItem = '.cart_item';
  readonly checkoutButton = '[data-test="checkout"]';
  readonly continueShoppingButton = '[data-test="continue-shopping"]';

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto('https://www.saucedemo.com/cart.html');
  }

  async getCartItemCount(): Promise<number> {
    return this.page.locator(this.cartItem).count();
  }

  async checkout() {
    await this.page.click(this.checkoutButton);
    await this.page.waitForURL('**/checkout-step-one.html', { timeout: 10000 });
  }

  async continueShopping() {
    await this.page.click(this.continueShoppingButton);
    await this.page.waitForURL('**/inventory.html', { timeout: 10000 });
  }

  async isCartEmpty(): Promise<boolean> {
    const count = await this.getCartItemCount();
    return count === 0;
  }
}
