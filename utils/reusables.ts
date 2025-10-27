import { Locator, Page, expect } from '@playwright/test';
import config from '../config/config.json';

export async function loginSuperIN(page: Page) {
  await page.goto(process.env.BASE_URL ?? config.baseURL.QA);

  await page.fill('input[name="un"]', config.credentials.SuperIN.username);
  await page.fill('input[name="pw"]', config.credentials.SuperIN.password);

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
    page.click('input[type="submit"]'),
  ]);

  // Ensure login successful
//   await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 10000 });
}

export async function loginAMM(page: Page) {
  await page.goto(process.env.BASE_URL ?? config.baseURL.QA);

  await page.fill('input[name="un"]', config.credentials.AMM.username);
  await page.fill('input[name="pw"]', config.credentials.AMM.password);

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
    page.click('input[type="submit"]'),
  ]);

  // Ensure login successful
//   await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 10000 });
}

export async function loginCPC(page: Page) {
  await page.goto(process.env.BASE_URL ?? config.baseURL.QA);

  await page.fill('input[name="un"]', config.credentials.CPC.username);
  await page.fill('input[name="pw"]', config.credentials.CPC.password);

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
    page.click('input[type="submit"]'),
  ]);

  // Ensure login successful
//   await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 10000 });
}

export async function loginMM(page: Page) {
  await page.goto(process.env.BASE_URL ?? config.baseURL.QA);

  await page.fill('input[name="un"]', config.credentials.MM.username);
  await page.fill('input[name="pw"]', config.credentials.MM.password);

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
    page.click('input[type="submit"]'),
  ]);

  // Ensure login successful
//   await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 10000 });
}

export async function loginVendor(page: Page) {
  await page.goto(process.env.BASE_URL ?? config.baseURL.QA);

  await page.fill('input[name="un"]', config.credentials.Vendor.username);
  await page.fill('input[name="pw"]', config.credentials.Vendor.password);

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
    page.click('input[type="submit"]'),
  ]);

  // Ensure login successful
//   await expect(page.locator('text=Dashboard').first()).toBeVisible({ timeout: 10000 });
}

export async function logout(page: Page) {
  // adjust selector according to your app
  const profile = page.locator('//div[@role="banner"]/nav[2]/div[3]//a/span/span');
  await profile.waitFor({ state: 'visible' });
  await profile.click({ force: true });

  // Optional small wait (Appian dropdown animations)
  await page.waitForTimeout(500);

  // Step 2 – Click "Sign Out"
  const signOut = page.getByText('Sign Out', { exact: true });
  await signOut.waitFor({ state: 'visible' });
  await page.waitForTimeout(500);
  await signOut.click();
  await page.waitForTimeout(1000);

}

export async function handleDropdown(page: Page, dropdownLocator: Locator, optionLocator: Locator) {
    await dropdownLocator.click();
    await optionLocator.click();
}
