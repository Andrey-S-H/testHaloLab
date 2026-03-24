import { test } from "@playwright/test";
import { AuthModal } from "../page-objects/authModal.ts";

test.describe("Flow 2", () => {
  test("validate login/register behavior", async ({ page }) => {
    const auth = new AuthModal(page);

    await auth.goto();

    await auth.negativeCheck();

    await auth.validateRequiredFields();

    await auth.validateIncorrectCredentials();

    await auth.validateErrorPersistence();
  });
});
