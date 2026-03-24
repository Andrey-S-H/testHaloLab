import { test } from "@playwright/test";
import { InterceptionFlow } from "../page-objects/InterceptionFlow.ts";

test.describe("Flow 4", () => {
  test("interception", async ({ page }) => {
    const interceptionFlow = new InterceptionFlow(page);

    await interceptionFlow.check200PresentGoods();

    await interceptionFlow.check200ApsentGoods();

    await interceptionFlow.check500();

    await interceptionFlow.checkNetworkAbort();
  });
});
