import { test } from "@playwright/test";
import { HomePage } from "../page-objects/homePage.ts";

test.describe("Flow 1", () => {
  test("validate homepage structure and navigation", async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();

    await home.negativeCheck();

    await home.validateHeroVisible();

    await home.primaryCtasValidate();

    await home.primaryCtaClick();

    await home.secondaryNavigationLinksValidation();
  });
});
