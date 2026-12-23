# Cypress E2E Practice

This project uses Cypress to test the publicly available [SauceDemo](https://www.saucedemo.com) shopping demo.

## Requirements

- Node.js and npm

## Install and run

```bash
npm install
npm run cy:open
```

If Cypress reports that its executable is missing, install the browser binary
for the version in `package-lock.json`, then reopen the runner:

```bash
npx cypress install
npm run cy:open
```

In the Cypress runner, choose **E2E Testing** and select a spec. To run all specs headlessly:

```bash
npm run cy:run
```

## Test organization

- `cypress/e2e/task1-login.cy.js` covers valid login, invalid password, and empty-field validation.
- `cypress/e2e/task1-navigation.cy.js` checks the cart link and page navigation.
- `cypress/e2e/task1-form.cy.js` submits the login form and checks the result.
- `cypress/e2e/task2-skills.cy.js` demonstrates visibility, text, attribute, and negative assertions, aliases, a `beforeEach` visit, and the reusable `cy.login()` custom command.
- `cypress/support/commands.js` defines the custom login command.

The successful login spec captures a screenshot during the run. Cypress saves it under `cypress/screenshots/`.

## Reflection

One challenge was choosing a public site with predictable elements that would support both login and navigation exercises. SauceDemo provides stable test credentials and selectors, so I used its documented demo login and `data-test` attributes instead of brittle positional selectors. Another detail was keeping each test independent; the `beforeEach` hooks revisit the login page, and tests that need an authenticated session sign in explicitly. The custom `cy.login()` command removes repeated login steps in Task 2 while Task 1 retains the requested hands-on form interactions. I verified the suite by running Cypress in headless mode and captured a screenshot from the successful login test.
