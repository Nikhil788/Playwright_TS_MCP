import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test.describe('Home page', () => {
  test('verifies page title is Jupiter Toys', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page).toHaveTitle('Jupiter Toys');
  });
});
