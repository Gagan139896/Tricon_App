import { BasePage } from './basePage';
import { Locator, Page } from '@playwright/test';

export class InitiateProjectPage extends BasePage {

  get propjectsTab(): Locator {
    return this.page.getByRole('link', { name: 'Projects' });
  }

  get moveOutTab(): Locator {
    return this.page.getByRole('link', { name: 'My Favorite Move Out Move Out' });
  }

  get projectID(): Locator {
    return this.page.getByRole('link', { name: 'Project - 21054' });
  }

  get taskTab(): Locator {
    return this.page.getByRole('link', { name: 'Tasks' });
  }





import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.getByRole('link', { name: 'Projects' }).click();
  await page.getByRole('link', { name: 'My Favorite Move Out Move Out' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Project - 21054' }).click();
  const page1 = await page1Promise;
  await page1.getByLabel('Scope ID').click();
  await page1.getByRole('link', { name: 'Tasks' }).click();
  await page1.getByRole('textbox', { name: 'Filter' }).click();
  await page1.getByRole('textbox', { name: 'Filter' }).fill('6728 Chesepeake Trail');
  await page1.getByRole('textbox', { name: 'Filter' }).click();
  await page1.goto('https://tahtest.appiancloud.com/suite/sites/tsw-portal/page/projects/record/lYBsddEj08iHQ7fYucEFbhPBu0oE8YH6UisPW64w_vj2wzWD9qJp-rJNatoaj_n0ESrCV0n_nMbTm5jm-Sz0A2x-8uOkHLp-B1A2PCz8Y_EloIkSMTMKA/view/summary');
  await page1.getByRole('heading', { name: 'Scope #' }).click();
  await page1.getByRole('link', { name: 'Tasks' }).click();
  await page1.getByRole('textbox', { name: 'Filter' }).click();
  await page1.getByRole('textbox', { name: 'Filter' }).fill('21054');
  await page1.getByRole('textbox', { name: 'Filter' }).press('Enter');
  await page1.getByRole('link', { name: '6728 Chesepeake Trail -' }).click();
  await page1.getByTestId('DatePickerWidget-calendarButton').first().click();
  await page1.getByRole('button', { name: 'Select Thursday, October 30th' }).click();
  await page1.getByTestId('DatePickerWidget-calendarButton').nth(1).click();
  await page1.getByTestId('DatePicker-focusableDay').click();
  await page1.getByTestId('DatePickerWidget-calendarButton').nth(2).click();
  await page1.getByRole('button', { name: 'Select Thursday, October 30th' }).click();
  await page1.getByRole('button', { name: 'Add Line Item' }).first().click();
  await page1.locator('.DropdownWidget---dropdown_caret').click();
  await page1.getByText('Full house').click();
  await page1.getByRole('combobox', { name: 'Item' }).click();
  await page1.getByRole('combobox', { name: 'Item' }).fill('s');
  await page1.getByText('Carpentry Cabinet Knob Install').click();
  await page1.getByRole('textbox', { name: 'Quantity' }).click();
  await page1.getByRole('textbox', { name: 'Quantity' }).fill('100');
  await page1.getByRole('textbox', { name: 'Quantity' }).press('Enter');
  await page1.getByRole('button', { name: 'Add Line Item' }).nth(1).click();
  await page1.locator('div').filter({ hasText: /^Picker$/ }).nth(1).click();
  await page1.getByRole('combobox', { name: 'Item' }).fill('r');
  await page1.getByText('Carpentry Cabinet Box Sienna').click();
  await page1.getByRole('row', { name: 'RRC  Resident Responsibility Chargebacks Required Carpentry Cabinet Box Sienna' }).getByLabel('Quantity').click();
  await page1.getByRole('row', { name: 'RRC  Resident Responsibility Chargebacks Required Carpentry Cabinet Box Sienna' }).getByLabel('Quantity').fill('4');
  await page1.getByRole('row', { name: 'RRC  Resident Responsibility Chargebacks Required Carpentry Cabinet Box Sienna' }).getByLabel('Quantity').press('Enter');
  await page1.getByLabel('Is Resident Present?').getByText('Yes').click();
  await page1.getByRole('paragraph').filter({ hasText: 'Click here to change to File' }).first().click();
  await page1.getByRole('link', { name: 'Click here to change to Draw' }).click();
  await page1.getByRole('link', { name: 'Click here to change to File' }).nth(1).click();
  await page1.locator('button').filter({ hasText: 'Upload' }).nth(2).click();
  await page1.locator('button').filter({ hasText: 'Upload' }).nth(2).setInputFiles('image (7).png');
  await page1.getByRole('link', { name: 'Click here to change to File' }).click();
  await page1.locator('button').filter({ hasText: 'Upload' }).nth(2).click();
  await page1.locator('button').filter({ hasText: 'Upload' }).nth(2).setInputFiles('image (7).png');
  await page1.getByLabel('Gas').getByText('On', { exact: true }).click();
  await page1.getByLabel('Power').getByText('On', { exact: true }).click();
  await page1.getByLabel('Water').getByText('On', { exact: true }).click();
  await page1.getByRole('link', { name: 'Yes' }).click();
  await page1.getByRole('textbox', { name: 'Additional Comments *' }).click();
  await page1.getByRole('textbox', { name: 'Additional Comments *' }).fill('test');
  await page1.getByRole('button', { name: 'CONTINUE TO SCHEDULING' }).click();
  await page1.locator('div').filter({ hasText: /^---In House---$/ }).nth(2).click();
  await page1.getByRole('combobox', { name: 'Vendor/In House Technician' }).fill('a');
  await page1.getByText('Active Pest Control').click();
  await page1.getByRole('button', { name: 'Apply to All Line Items' }).click();
  await page1.getByTestId('DatePickerWidget-calendarButton').nth(3).click();
  await page1.getByTestId('DatePicker-focusableDay').click();
  await page1.getByText('Yes').click();
  await page1.getByRole('textbox', { name: 'Description' }).click();
  await page1.getByRole('textbox', { name: 'Description' }).fill('test desc');
  await page1.getByRole('button', { name: 'Submit' }).click();
  await page1.getByRole('button', { name: 'Yes' }).click();
});