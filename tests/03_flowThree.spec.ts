import { test } from "@playwright/test";
import { EsportsDropdownFlow } from "../page-objects/esportsDropdownFlow";

test.describe("Flow 3", () => {
  test("Work with mega dropdown and validate content", async ({ page }) => {
    const esports = new EsportsDropdownFlow(page);

    await esports.goto();

    await esports.negativeCheck();

    await esports.openMegaDropdownOnHover();
  });
});
