import { test as setup, expect } from '@playwright/test';
import path from 'path';

// https://playwright.dev/docs/auth
const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {

    await page.goto('https://conduit.bondaracademy.com');
    await page.getByText('Sign in').click();
    await page.getByRole('textbox', { name: 'Email' }).fill('test.userA@test.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('test1234');
    await page.getByRole('button', { name: 'Sign in'}).click();
    
    await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible();
    
    // End of authentication steps.
    await page.context().storageState({ path: authFile });
});