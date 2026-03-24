import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  private page: Page;
  private heroSection: Locator;
  private secondaryNavigationLinkCreate: Locator;
  private secondaryNavigationLinkEsports: Locator;
  private primaryCtaAgreePolicyButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heroSection = page.getByRole("banner");
    this.secondaryNavigationLinkCreate = page.locator(
      'a[href="https://raven.gg/create/"]',
    );
    this.secondaryNavigationLinkEsports = page.locator(
      'a[href="https://raven.gg/esports"]',
    );
    this.primaryCtaAgreePolicyButton = page.getByRole("button", {
      name: "I Agree",
    });
  }

  async goto() {
    await this.page.goto("/");
  }

  async validateHeroVisible() {
    await expect(this.heroSection).toBeVisible();
  }

  async primaryCtasValidate() {
    await expect(this.primaryCtaAgreePolicyButton).toBeVisible();
  }

  async primaryCtaClick() {
    await this.primaryCtaAgreePolicyButton.click(); //In this flow, the “I Agree” button is seen as the primary CTA, and it is also the first interactive element that is useful after attracting attention to the site. Interaction with this element is binding for further work with the site
    await expect(this.primaryCtaAgreePolicyButton).toBeHidden();
  }

  async secondaryNavigationLinksValidation() {
    await expect(this.secondaryNavigationLinkCreate).toBeVisible();
    await expect(this.secondaryNavigationLinkEsports).toBeVisible();
  }

  async negativeCheck() {
    await expect(
      this.page.getByRole("button", { name: "I Agree" }),
    ).toHaveCount(1);
  }
}
