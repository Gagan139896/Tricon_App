import { BasePage } from './basePage';
import { Locator, Page } from '@playwright/test';

export class InitiateProjectPage extends BasePage {

  get propertiesTab(): Locator {
    return this.page.getByRole('link', { name: 'Properties' });
  }

  get searchPropertyInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Search Properties' });
  }

  get propertyID(): Locator {
    return this.page.getByRole('link', { name: '{config.property.ID}' });
  }

  get relatedActionsLink(): Locator {
    return this.page.getByRole('tab', { name: 'Related Actions' });
  }

  get initiateMasterProjectLink(): Locator {
    return this.page.getByRole('link', { name: 'Initiate Master Project' });
  }

  get projectSourceDDL(): Locator {
    return this.page.getByRole('combobox', { name: 'Project Source' });
  }

  get moveOutDDLOption(): Locator {
    return this.page.getByText('Move Out', { exact: true });
  }

  get moveOutNowLaterDDL(): Locator {
    return this.page.getByRole('combobox', { name: 'Initiate Move Out Now or' });
  }

  get NowDDLOption(): Locator {
    return this.page.getByText('Now', { exact: true });
  }

  get isOccupiedDDL(): Locator {
    return this.page.locator('[id="958531746e379c56a89368a867d5d94b_value"] > .DropdownWidget---dropdown_caret');
  }

  get vacantDDLOption(): Locator {
    return this.page.getByRole('option', { name: 'Vacant' });
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  get yesButton(): Locator {
    return this.page.getByRole('button', { name: 'Yes' });
  }

  get tasksTab(): Locator {
    return this.page.getByRole('link', { name: 'Tasks' });
  }

  get moveOutDatePicker(): Locator {
    return this.page.getByTestId('DatePickerWidget-calendarButton').first();
  }

  get inspectionDatePicker(): Locator {
    return this.page.getByTestId('DatePicker-focusableDay');
  }

  get estimatedCompletionDatePicker(): Locator {
    return this.page.getByTestId('DatePickerWidget-calendarButton').nth(1);
  }

  get addInteriorLineItem(): Locator {
    return this.page.getByRole('button', { name: 'Add Line Item' }).first()
  }

  get addExteriorLineItem(): Locator {
    return this.page.getByRole('button', { name: 'Add Line Item' }).nth(1)
  }

  get roomInteriorDDL(): Locator {
    return this.page.locator('.DropdownWidget---dropdown_caret')
  }
  
  get roomInteriorItem(): Locator {
    return this.page.locator('.DropdownWidget---dropdown_caret')
  }

  get roomExteriorItem(): Locator {
    return this.page.locator('.DropdownWidget---dropdown_caret')
  }

}