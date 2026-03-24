import { Page, Locator, expect, APIResponse } from "@playwright/test";
import testData from "../test-data/testData.json" assert { type: "json" };

export class InterceptionFlow {
  private page: Page;
  private listOfProducts: Locator;

  constructor(page: Page) {
    this.page = page;
    this.listOfProducts = this.page.locator(".products li");
  }

  async check200PresentGoods() {
    let response: APIResponse;

    let mockHtmlGoodsPresent = "";

    try {
      //Get the value from JSON
      const raw: unknown = testData.mockHtmlGoodsPresent;

      //Check the presence and type
      if (typeof raw !== "string") {
        throw new Error("mockHtmlGoodsPresent is missing or not a string");
      }

      //Remove BOM and spaces
      const cleaned = raw.replace(/^\uFEFF/, "").trim();
      if (cleaned.length === 0) {
        throw new Error("mockHtmlGoodsPresent is empty");
      }

      //Decode Base64
      let decoded: string;
      try {
        decoded = Buffer.from(cleaned, "base64").toString("utf-8");
      } catch (e) {
        throw new Error("mockHtmlGoodsPresent is not valid base64");
      }

      //Validation of the result as HTML
      if (!/<(doctype|html|body|head|div|span|script)/i.test(decoded)) {
        throw new Error("Decoded content does not look like HTML");
      }

      //Saving the decoded HTML
      mockHtmlGoodsPresent = decoded;
    } catch (err) {
      //Error spec
      console.error("Mock HTML error:", err);
      throw err;
    }

    await this.page.route(
      "https://raven.gg/shop/?chart_id=1210718",
      async (route) => {
        response = await this.page.request.fetch(route.request());
        await route.fulfill({
          headers: { "content-type": "text/html; charset=utf-8" },
          body: mockHtmlGoodsPresent,
        });
      },
    );
    await this.page.goto(testData.urlShop, { waitUntil: "networkidle" });

    await expect(this.listOfProducts.first()).toBeVisible();
    const count = await this.listOfProducts.count();
    for (let i = 0; i < count; i++) {
      const item = this.listOfProducts.nth(i);

      const itemimage = item.locator(".product_image");
      await expect(itemimage).toBeVisible();
      const itemName = item.locator(".product_name");
      await expect(itemName).toBeVisible();
      const itemPrice = item.locator(".product_price");
      await expect(itemPrice).toBeVisible();
    }
  }

  async check200ApsentGoods() {
    let response: APIResponse;
    await this.page.route(
      "https://raven.gg/shop/?chart_id=1210718",
      async (route) => {
        response = await this.page.request.fetch(route.request());
        const originalHtml = await response.text();

        //Delete the entire products block (including content)
        const mockHtmlGoodsApsent = originalHtml.replace(
          /<ul\s+class=["']products["'][\s\S]*?<\/ul>/i,
          '<ul class="products"></ul>',
        );

        await route.fulfill({
          headers: { "content-type": "text/html; charset=utf-8" },
          body: mockHtmlGoodsApsent,
        });
      },
    );

    await this.page.goto(testData.urlShop, { waitUntil: "networkidle" });
    await expect(this.listOfProducts).toHaveCount(0);
  }

  async check500() {
    this.page.route(
      "https://raven.gg/shop/?chart_id=1210718",
      async (route) => {
        let html = testData.HtmlError;
        if (html.includes("\\n")) {
          html = html.replace(/\\n/g, "\n");
        }

        await route.fulfill({
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
          body: html,
        });
      },
    );

    await this.page.goto(testData.urlShop, { waitUntil: "networkidle" });

    const error = this.page.locator(".error-code");
    await expect(error).toBeVisible();
    await expect(error).toHaveText("500");
  }

  //Negative-case scenario: simulate a network error and expect navigation to fail
  async checkNetworkAbort() {
    //Interception before navigation
    this.page.route("https://raven.gg/shop/?chart_id=1210718", (route) => {
      //Forcefully aborting the request - simulating a network error
      route.abort("failed");
    });

    //We expect navigation to end with an error.
    await expect(this.page.goto(testData.urlShop)).rejects.toThrow();
  }
}
