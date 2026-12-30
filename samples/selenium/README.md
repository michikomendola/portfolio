# Selenium UI & API sample

Practice suite in TypeScript. UI tests use `selenium-webdriver` and Page Object Model against [Sauce Demo](https://www.saucedemo.com). API tests use `fetch` against [Restful Booker](https://restful-booker.herokuapp.com).

This is a sample project, not production work.

## What it tests

- Valid login lands on inventory
- Locked-out user sees an error
- Adding a backpack updates the cart badge
- Restful Booker create, read, update, delete, and list

## Structure

```
pages/        Page objects
tests/        Mocha specs for UI and API
```

## How to run

Chrome must be installed. Selenium Manager downloads a matching driver.

```bash
cd samples/selenium
npm install
npm test
```
