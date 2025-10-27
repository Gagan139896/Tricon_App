import { test, expect } from '@playwright/test';
import config from '../config/config.json';
import MoveOutPage from '../pages/moveOutPage';
import { loginSuperIN, loginAMM, logout, handleDropdown } from '../utils/reusables';


test('Search and click property by ID', async ({ page }) => {
    
    // 1. Create Page Object
    const moveOutPage = new MoveOutPage(page);

    // 2. Login as Superindentendent
     await loginSuperIN(page);

    // 3. Click on Properties tab
    await moveOutPage.clickProperties();

    // 4. Fill search box with property ID
    const propertyID = config.property.ID;
    await moveOutPage.searchProperties(propertyID);

    // 5. Click Search button
    await moveOutPage.clickSearchButton();


    // 6. Click on the property ID in the results
    await moveOutPage.clickPropertyID();

    // 7. Click on Related Actions
    await moveOutPage.clickRelatedActions();

    // 8. Click on Initiate Master Project
    await moveOutPage.clickInitiateProject();

    // 9. Select Move Out from Project Source dropdown
    await moveOutPage.projectSourceDropdown();

    // 10. Select Now from Initiate Move Out Now or Later dropdown
    // await moveOutPage.initiateNowOrLater();

    await page.waitForTimeout(10000);

    // 7. Assertion
    // await expect(page).toHaveURL(/property-details/); // adjust regex/url
});
