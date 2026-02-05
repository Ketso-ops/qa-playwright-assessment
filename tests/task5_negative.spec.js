const { test, expect } = require('@playwright/test');



test('Task 5: Login with invalid credentials', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');



  // Enter invalid login

  await page.fill('#user-name', 'wrong_user');

  await page.fill('#password', 'wrong_pass');

  await page.click('#login-button');



  // Assert error message

  const errorMsg = await page.locator('[data-test="error"]').textContent();

  console.log('Error message:', errorMsg);

  expect(errorMsg.toLowerCase()).toContain('username and password do not match');

});



test('Task 5: Checkout with empty fields', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');



  // Login with valid user

  await page.fill('#user-name', 'standard_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');



  // Add one item to cart

  await page.locator('button.btn_inventory').first().click();

  await page.click('.shopping_cart_link');

  await page.click('[data-test="checkout"]');



  // Leave all fields empty and continue

  await page.fill('[data-test="firstName"]', '');

  await page.fill('[data-test="lastName"]', '');

  await page.fill('[data-test="postalCode"]', '');

  await page.click('[data-test="continue"]');



  // Assert validation error

  const errorMsg = await page.locator('[data-test="error"]').textContent();

  console.log('Checkout validation message:', errorMsg);

  expect(errorMsg.toLowerCase()).toContain('first name is required');

});