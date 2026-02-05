This project is a Playwright automation suite developed using JavaScript/TypeScript to validate the core functionalities of the Swag Labs demo website (https://www.saucedemo.com
). The project demonstrates practical QA skills, including async handling, selector strategies, assertions, loops, and error handling. It covers key workflows such as login validation, product listing and sorting, cart operations, checkout processes, and negative or edge case testing.

How to Run the Tests
Open the project folder in Visual Studio Code and ensure you are in the root directory containing the package.json file.

Open the integrated terminal in VS Code by selecting Terminal → New Terminal (PowerShell is used by default).

Install all project dependencies by running npm install and wait for the installation to complete.

Install the required Playwright browsers by running npx playwright install.

Confirm that the test files are detected by running npx playwright test --list.

Execute the tests in headless mode using npx playwright test.

Run the tests with the browser UI visible using npx playwright test --headed.
For Example task1: npx playwright test task1_swagLabs.spec.js --headed

