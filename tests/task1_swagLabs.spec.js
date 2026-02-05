const { test, expect } = require('@playwright/test');



test('Task 2: Product List & Sorting', async ({ page }) => {

  // 1️⃣ Navigate and login

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');



  // 2️⃣ Wait for products to load

  await page.waitForSelector('.inventory_item');



  // 3️⃣ Select "Price (low to high)" from dropdown

  await page.selectOption('[data-test="product_sort_container"]', 'lohi');



  // 4️⃣ Wait for sorting to apply

  await page.waitForFunction(() => {

    const prices = Array.from(document.querySelectorAll('.inventory_item_price'))

      .map(p => parseFloat(p.textContent.replace('$','').trim()));

    return prices[0] === Math.min(...prices);

  });



  // 5️⃣ Get product titles and prices

  const titles = await page.locator('.inventory_item_name').allTextContents();

  const pricesText = await page.locator('.inventory_item_price').allTextContents();



  // 6️⃣ Convert prices to numbers

  const prices = pricesText.map(p => parseFloat(p.replace('$','').trim()));



  // 7️⃣ Assert numeric sorting (low to high)

  const sortedPrices = [...prices].sort((a, b) => a - b);

  expect(prices).toEqual(sortedPrices);



  // 8️⃣ Optional: Assert first product is the cheapest

  expect(prices[0]).toBe(Math.min(...prices));

  console.log(`Cheapest product: ${titles[0]} - $${prices[0]}`);



  // 9️⃣ Log all products (title + price) for verification

  titles.forEach((title, i) => {

    console.log(`${title} - $${prices[i]}`);

  });



  // 🔟 Screenshot after sorting

  await page.screenshot({ path: 'screenshots/task2-products.png', fullPage: true });

});

