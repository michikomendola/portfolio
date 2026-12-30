import { By, until, type WebDriver } from "selenium-webdriver";

export class LoginPage {
  constructor(private readonly driver: WebDriver) {}

  async open() {
    await this.driver.get("https://www.saucedemo.com/");
    await this.driver.wait(until.elementLocated(By.css('[data-test="username"]')), 10000);
  }

  async login(username: string, password: string) {
    await this.driver.findElement(By.css('[data-test="username"]')).sendKeys(username);
    await this.driver.findElement(By.css('[data-test="password"]')).sendKeys(password);
    await this.driver.findElement(By.css('[data-test="login-button"]')).click();
  }

  async errorText() {
    const error = await this.driver.wait(
      until.elementLocated(By.css('[data-test="error"]')),
      10000
    );
    return error.getText();
  }
}
