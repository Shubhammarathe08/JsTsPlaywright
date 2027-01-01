import { test, expect, Locator } from '@playwright/test';

test('locators test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    //create the locator + actions(click, fill, textContent, isVisible....)

    let emailId: Locator = page.getByRole('textbox', { name: 'E-Mail Address' });
    await emailId.fill('shubhammarathe08@gmail.com');

    await page.getByRole('textbox', { name: 'Password' }).fill('Aab@123456');

    await page.getByRole('button', { name: 'Login' }).click();

    let searchBox = page.locator("//input[@name='search']");
    await searchBox.fill('macbook');

    let header_val : string|null = 
    await page.getByRole('heading', {name:'Returning Customer', level :2}).textContent();
    await page.waitForTimeout(5000);
});
