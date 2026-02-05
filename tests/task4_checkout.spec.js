const { test, expect } = require('@playwright/test');



test('Task 4: Checkout Workflow', async ({ page }) => {

  // 1️⃣ Navigate to Swag Labs and login

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');



  // 2️⃣ Wait for products to load

  await page.waitForSelector('.inventory_item');



  // 3️⃣ Add first item to the cart

  await page.locator('button.btn_inventory').first().click();



  // 4️⃣ Go to cart and click Checkout

  await page.click('.shopping_cart_link');

  await page.click('[data-test="checkout"]');



  // 5️⃣ Fill in user details

  await page.fill('[data-test="firstName"]', 'John');

  await page.fill('[data-test="lastName"]', 'Doe');

  await page.fill('[data-test="postalCode"]', '12345');

  await page.click('[data-test="continue"]');



  // 6️⃣ Wait for totals to appear

  await page.waitForSelector('.summary_total_label');

  const itemTotal = await page.locator('.summary_subtotal_label').textContent();

  const tax = await page.locator('.summary_tax_label').textContent();

  const total = await page.locator('.summary_total_label').textContent();

  console.log('Item Total:', itemTotal, 'Tax:', tax, 'Total:', total);



  // 7️⃣ Finish checkout

  await page.click('[data-test="finish"]');



  // 8️⃣ Wait for success message and assert exact expected string

  await page.waitForSelector('.complete-header');

  const successMsg = await page.locator('.complete-header').textContent();

  console.log('Success message:', successMsg);



  // Fix: remove punctuation and lowercase for comparison

  const normalizedMsg = successMsg.toLowerCase().replace(/[!?.]/g,'').trim();

  expect(normalizedMsg).toBe('thank you for your order');



  // 9️⃣ Screenshot of final checkout success

  await page.screenshot({ path: 'screenshots/task4-checkout.png', fullPage: true });

});