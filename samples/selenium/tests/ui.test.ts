import assert from "node:assert/strict";
import { Builder, type WebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";

async function buildDriver(): Promise<WebDriver> {
  const options = new chrome.Options();
  options.addArguments(
    "--headless=new",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--window-size=1280,800"
  );
  return new Builder().forBrowser("chrome").setChromeOptions(options).build();
}

describe("Sauce Demo UI with Selenium", function () {
  let driver: WebDriver;

  beforeEach(async function () {
    driver = await buildDriver();
  });

  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("logs in a standard user and shows products", async function () {
    const login = new LoginPage(driver);
    const inventory = new InventoryPage(driver);

    await login.open();
    await login.login("standard_user", "secret_sauce");
    await inventory.waitUntilLoaded();

    assert.match(await driver.getCurrentUrl(), /inventory/);
    assert.equal(await inventory.titleText(), "Products");
  });

  it("shows an error for a locked out user", async function () {
    const login = new LoginPage(driver);

    await login.open();
    await login.login("locked_out_user", "secret_sauce");

    assert.match(await login.errorText(), /locked out/i);
  });

  it("updates the cart badge after adding a backpack", async function () {
    const login = new LoginPage(driver);
    const inventory = new InventoryPage(driver);

    await login.open();
    await login.login("standard_user", "secret_sauce");
    await inventory.waitUntilLoaded();
    await inventory.addBackpackToCart();

    assert.equal(await inventory.cartCount(), "1");
  });
});
