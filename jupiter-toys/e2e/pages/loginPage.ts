import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  readonly usernameInput = '#user-name';
  readonly passwordInput = '#password';
  readonly loginButton = '#login-button';
  readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async loginAndExpectSuccess() {
    await this.page.waitForURL('**/inventory.html', { timeout: 10000 });
  }

  async loginAndExpectFailure() {
    await this.page.waitForTimeout(2000);
    await this.page.waitForSelector(this.errorMessage, { timeout: 5000 });
  }

  async getErrorMessage(): Promise<string> {
    return (await this.page.textContent(this.errorMessage)) || '';
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.page.isVisible(this.errorMessage);
  }
}
