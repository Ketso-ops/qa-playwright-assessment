const { test, expect } = require('@playwright/test');



test('Validate login functionality on Swag Labs', async ({ page }) => {

  // 1. Navigate to Swag Labs

  await page.goto('https://www.saucedemo.com/');



  // 2. Login with valid credentials

  await page.fill('#user-name', 'standard_user'); // username input

  await page.fill('#password', 'secret_sauce');   // password input

  await page.click('#login-button');              // login button



  // 3. Assert that the product page loads

  await expect(page.locator('.title')).toHaveText('Products');



  // 4. Capture a screenshot

  await page.screenshot({ path: 'screenshots/login-success.png', fullPage: true });

});

