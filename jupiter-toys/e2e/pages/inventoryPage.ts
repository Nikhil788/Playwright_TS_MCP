import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class InventoryPage extends BasePage {
  readonly inventoryContainer = '#inventory_container';
  readonly cartBadge = '.shopping_cart_badge';
  readonly cartLink = '.shopping_cart_link';
  readonly sortDropdown = '[data-test="product_sort_container"]';

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto('https://www.saucedemo.com/inventory.html');
  }

  async addItemToCart(itemName: string) {
    const itemButton = `button[data-test="add-to-cart-${itemName}"]`;
    await this.page.click(itemButton);
    await this.page.waitForSelector(`button[data-test="remove-${itemName}"]`, { timeout: 5000 });
  }

  async getCartBadgeCount(): Promise<string> {
    try {
      await this.page.waitForSelector(this.cartBadge, { timeout: 2000 });
      const badge = await this.page.textContent(this.cartBadge);
      return badge || '0';
    } catch {
      return '0';
    }
  }

  async goToCart() {
    await this.page.click(this.cartLink);
    await this.page.waitForURL('**/cart.html', { timeout: 10000 });
  }

  async isInventoryDisplayed(): Promise<boolean> {
    return this.page.isVisible(this.inventoryContainer);
  }

  async getProductNames(): Promise<string[]> {
    return this.page.locator('[data-test="inventory-item-name"]').allTextContents();
  }
}
