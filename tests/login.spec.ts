import { test, expect } from '@playwright/test';
import config from '../config/config.json';

test('login test', async ({ page }) => {
  const baseURLRaw = (config as any).baseURL?.QA ?? process.env.BASE_URL ?? 'https://tahtest.appiancloud.com/suite/';
  const baseURL = baseURLRaw.endsWith('/') ? baseURLRaw.slice(0, -1) : baseURLRaw;
    const username = (config as any).credentials.SuperIN.username;
    const password = (config as any).credentials.SuperIN.password;

   

  // Page ko base URL par navigate karo
  await page.goto(baseURL);

  // Username aur password fields ko fill karo
  await page.fill('input[name="un"]', username);
  await page.fill('input[name="pw"]', password);

  // Submit button ko click karo and wait for navigation or a dashboard element
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 }).catch(() => {}),
    page.click('input[type="submit"]'),
  ]);

  // Safer verification: check either the expected URL path or a dashboard selector
  const expectedPath = '/sites/tsw-portal';
  const currentUrl = page.url();
  if (currentUrl.includes(expectedPath)) {
    // OK
  } else {
    // Fallback: look for a dashboard-specific element (adjust selector if needed)
    await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 10000 });
  }
});
