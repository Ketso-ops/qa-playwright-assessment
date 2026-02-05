const { test, expect } = require('@playwright/test');



test('Task 2: Product list sorts by price (low to high)', async ({ page }) => {

  // Login

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');



  // Ensure products page loaded

  await expect(page.locator('.title')).toHaveText('Products');



  // Select "Price (low to high)"

  await page.selectOption('.product_sort_container', 'lohi');



  // Get all prices as text

  const priceTexts = await page.locator('.inventory_item_price').allTextContents();



  // Convert prices to numbers

  const prices = priceTexts.map(price =>

    parseFloat(price.replace('$', ''))

  );



  // Create sorted copy

  const sortedPrices = [...prices].sort((a, b) => a - b);



  // Assert prices are sorted correctly

  expect(prices).toEqual(sortedPrices);



  // Extra validation: titles and prices count match

  const titles = await page.locator('.inventory_item_name').allTextContents();

  expect(titles.length).toBe(prices.length);

});