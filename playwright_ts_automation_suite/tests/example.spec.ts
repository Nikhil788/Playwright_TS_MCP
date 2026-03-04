import { test, expect} from '@playwright/test';

test('should have correct page title', async({page}) => {
    await page.goto('http://www.planit.com/');
    await expect(page).toHaveTitle('Home - Planit');
    await page.click('text=Contact Us');
    await expect(page).toHaveTitle('Contact Us - Planit');
    await page.goBack();
    await expect(page).toHaveTitle('Home - Planit');
});

test('should search for "AI Solution" and assert results', async ({ page }) => {
    await page.goto('https://www.planit.com/');
    await page.fill('input[aria-label="Search the site"]', 'AI Solutions');
    await page.press('input[aria-label="Search the site"]', 'Enter');
    await expect(page.locator('h1')).toHaveText(/Search Results for: AI Solutions/i);
    });