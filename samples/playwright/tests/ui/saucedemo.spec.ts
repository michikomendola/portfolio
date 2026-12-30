import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { InventoryPage } from "../../pages/InventoryPage";

test.describe("Sauce Demo UI", () => {
  test("standard user can log in and see inventory", async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.login("standard_user", "secret_sauce");

    await expect(page).toHaveURL(/inventory/);
    await expect(inventory.title).toHaveText("Products");
  });

  test("locked out user sees an error", async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login("locked_out_user", "secret_sauce");

    await expect(login.error).toContainText("locked out");
  });

  test("adding a backpack updates the cart badge", async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.login("standard_user", "secret_sauce");
    await inventory.addBackpackToCart();

    await expect(inventory.cartBadge).toHaveText("1");
  });
});
