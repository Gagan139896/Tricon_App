import { Page, Locator } from '@playwright/test';
import config from '../config/config.json';
import { loginSuperIN, loginAMM, logout, handleDropdown } from '../utils/reusables';


export default class MoveOutPage {
    readonly page: Page;
    readonly propertiesTab: Locator;
    readonly searchProperty: Locator;
    readonly searchButton: Locator;
    readonly propertyID: Locator;
    readonly relatedActionsLink: Locator;
    readonly initiateProjectLink: Locator;
    readonly projectSourceLocator: Locator;
    readonly moveOutOptionLocator: Locator;
    readonly initiateNowLater: Locator;
    readonly initiateNowLaterOption: Locator;



    constructor(page: Page) {
        this.page = page;

        // Common selectors — adapt to your app's attributes (id/name/data-testid)
        this.propertiesTab = page.getByRole('link', { name: 'Properties' });
        this.searchProperty = page.getByPlaceholder('Search Properties');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        // this.propertyID = page.getByText(`${config.property.ID}`);
        this.propertyID = page.getByRole('link', { name: `${config.property.ID}` });
        this.relatedActionsLink = page.locator('text=Related Actions');
        this.initiateProjectLink = page.locator('text=Initiate Master Project');
        this.projectSourceLocator = page.locator('div[role="combobox"]:has-text("Project Source")');
        this.moveOutOptionLocator = page.locator('li[role="option"]:has-text("Move Out")');
        this.initiateNowLater = page.locator('div:has(label:has-text("Initiate Move Out Now or Later?")) div[role="combobox"]');
        this.initiateNowLaterOption = page.locator('li[role="option"]:has-text("Now")');

    }

   


    async clickProperties() {
        await this.propertiesTab.click();
    }

    async searchProperties(ID: string) {
        await this.searchProperty.fill(ID);
    }

    async clickSearchButton() {
        await this.searchButton.click();
    }

    async clickPropertyID() {
        await this.propertyID.click();
    }

    async clickRelatedActions() {
        await this.relatedActionsLink.click();
    }

    async clickInitiateProject() {
        await this.initiateProjectLink.click();
    }

    async projectSourceDropdown() {
        await handleDropdown(this.page, this.projectSourceLocator, this.moveOutOptionLocator);
    }

    async initiateNowOrLater() {
        await handleDropdown(this.page, this.initiateNowLater, this.initiateNowLaterOption);
    }

}