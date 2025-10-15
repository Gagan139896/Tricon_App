import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
    test('should login with valid credentials', async ({ page }) => {
        await page.goto('https://tahtest.appiancloud.com/suite/');
        await page.fill('input[name="un"]', 'Pushp.SuperIN');
        await page.fill('input[name="pw"]', 'testrules@1234');
        await page.click('input[type="submit"]');
        await expect(page).toHaveURL('https://tahtest.appiancloud.com/suite/sites/tsw-portal');
        // await expect(page.locator('//div[@role="banner"]/nav[2]//span[text()="Tasks"]')).toBeVisible();
        await expect(page.getByText('Tasks')).toBeVisible();

    });

    test('should show error with invalid credentials', async ({ page }) => {
        await page.goto('https://tahtest.appiancloud.com/suite/');
        await page.fill('input[name="un"]', 'ABC');
        await page.fill('input[name="pw"]', '123');
        await page.click('input[type="submit"]');
        await expect(page.locator('text=The username/password entered is invalid. Usernames and passwords are case sensitive.')).toBeVisible();
    });
});