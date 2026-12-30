# Playwright UI & API sample

Practice suite in TypeScript. UI tests use Page Object Model against [Sauce Demo](https://www.saucedemo.com). API tests use Playwright's `request` context against [Restful Booker](https://restful-booker.herokuapp.com).

This is a sample project, not production work.

## What it tests

- Valid login lands on the inventory page
- Locked-out user sees an error
- Adding Sauce Labs Backpack updates the cart badge
- Restful Booker auth plus create, read, update, and delete
- Booking list returns ids

## Structure

```
pages/           Page objects for login and inventory
tests/ui/        Browser specs
tests/api/       Request-context specs
playwright.config.ts
```

## How to run

```bash
cd samples/playwright
npm install
npx playwright install chrome
npm test
```

HTML report: `npx playwright show-report`
