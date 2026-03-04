import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto('https://jupiter.cloud.planittesting.com/#/');
  }

  async getTitle(): Promise<string> {
    return this.title();
  }
}
