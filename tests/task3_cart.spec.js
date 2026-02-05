const { test, expect } = require('@playwright/test');



test('Task 3: Add & Remove Cart Items', async ({ page }) => {

  // Navigate and login

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');



  // Wait for products

  await page.waitForSelector('.inventory_item');



  // Add first 3 items

  const addButtons = page.locator('button.btn_inventory');

  await addButtons.nth(0).click();

  await addButtons.nth(1).click();

  await addButtons.nth(2).click();



  // Validate cart count = 3

  const cartCount = await page.locator('.shopping_cart_badge').textContent();

  expect(cartCount).toBe('3');



  // Remove first item

  await addButtons.nth(0).click();



  // Validate cart count = 2

  const newCartCount = await page.locator('.shopping_cart_badge').textContent();

  expect(newCartCount).toBe('2');



  // Go to cart and log remaining items

  await page.click('.shopping_cart_link');

  const cartItems = await page.locator('.cart_item .inventory_item_name').allTextContents();

  console.log('Items in cart:', cartItems);



  // Screenshot for Task 3

  await page.screenshot({ path: 'screenshots/task3-cart.png', fullPage: true });

});

