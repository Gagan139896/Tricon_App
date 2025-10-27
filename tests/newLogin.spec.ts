import { test, expect, Page } from '@playwright/test';
import { loginSuperIN, loginAMM, logout } from '../utils/reusables';

test('call login and logout from resuables', async ({ page }) => {
    
    await loginSuperIN(page);
   
    await logout(page);

    await loginAMM(page);

    await logout(page);
   
});



