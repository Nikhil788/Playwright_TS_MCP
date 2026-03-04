import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class CheckoutPage extends BasePage {
  readonly firstNameInput = '[data-test="firstName"]';
  readonly lastNameInput = '[data-test="lastName"]';
  readonly postalCodeInput = '[data-test="postalCode"]';
  readonly continueButton = '[data-test="continue"]';
  readonly finishButton = '[data-test="finish"]';
  readonly successMessage = '.complete-header';

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto('https://www.saucedemo.com/checkout-step-one.html');
  }

  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.postalCodeInput, postalCode);
  }

  async clickContinue() {
    await this.page.click(this.continueButton);
    await this.page.waitForURL('**/checkout-step-two.html', { timeout: 10000 });
  }

  async clickFinish() {
    await this.page.click(this.finishButton);
    await this.page.waitForURL('**/checkout-complete.html', { timeout: 10000 });
  }

  async getSuccessMessage(): Promise<string> {
    return this.page.textContent(this.successMessage) || '';
  }
}
