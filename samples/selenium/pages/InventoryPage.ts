import { By, until, type WebDriver } from "selenium-webdriver";

export class InventoryPage {
  constructor(private readonly driver: WebDriver) {}

  async waitUntilLoaded() {
    await this.driver.wait(until.elementLocated(By.css('[data-test="title"]')), 10000);
  }

  async titleText() {
    return this.driver.findElement(By.css('[data-test="title"]')).getText();
  }

  async addBackpackToCart() {
    await this.driver.findElement(By.css('[data-test="add-to-cart-sauce-labs-backpack"]')).click();
  }

  async cartCount() {
    const badge = await this.driver.wait(
      until.elementLocated(By.css(".shopping_cart_badge")),
      10000
    );
    return badge.getText();
  }
}
