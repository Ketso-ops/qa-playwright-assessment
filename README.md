This project is a Playwright automation suite developed using JavaScript/TypeScript to validate the core functionalities of the Swag Labs demo website (https://www.saucedemo.com
). The project demonstrates practical QA skills, including async handling, selector strategies, assertions, loops, and error handling. It covers key workflows such as login validation, product listing and sorting, cart operations, checkout processes, and negative or edge case testing.

The first task in this project focuses on validating the login functionality. The test navigates to the Swag Labs website and logs in using the standard credentials (standard_user / secret_sauce). After a successful login, it asserts that the product page loads and captures a screenshot for verification. This task demonstrates foundational automation testing practices, including proper selector usage, async handling, and screenshot capture.

The second task verifies product listing and sorting. After logging in, the test selects the “Price (low to high)” option from the product sorting dropdown. It then checks that the products are arranged correctly by price and ensures that both product titles and prices are accurate. This test emphasizes working with multiple elements using Playwright utilities like allTextContents() and demonstrates the importance of robust assertions.

The third task focuses on cart operations, including adding and removing items. Three products are added to the cart, and the cart count indicator is validated. One item is then removed, and the remaining cart contents are asserted to match expectations. This task demonstrates advanced locator strategies, loop handling for repetitive actions, and thorough assertion practices.

The fourth task covers the end-to-end checkout workflow. Items are added to the cart, the user navigates to checkout, and required fields such as first name, last name, and zip code are completed. The test verifies the total amount and tax, completes the purchase, and asserts that a success message is displayed. This workflow demonstrates full end-to-end automation, form handling, and validation checks.

The fifth task focuses on negative and edge case scenarios to ensure proper error handling. Examples include logging in with invalid credentials and asserting the correct error message, or attempting checkout with empty required fields and validating that appropriate error messages appear. These tests are important to ensure the system behaves predictably under unexpected or incorrect inputs.

To run this project, the repository must first be cloned and dependencies installed using npm install. Playwright browsers should also be installed using npx playwright install. Each test task is run individually using PowerShell with the command:

