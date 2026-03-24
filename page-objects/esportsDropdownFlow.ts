import { Page, Locator, expect } from "@playwright/test";
import { HomePage } from "./homePage";

export class EsportsDropdownFlow {
  private page: Page;
  private homePage: HomePage;
  private secondaryNavigationLinkEsports: Locator;
  private megaDropdown: Locator;
  private dropdownItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homePage = new HomePage(page);
    this.secondaryNavigationLinkEsports = page.locator(
      ".menu-item.gallery-menu",
    );
    this.megaDropdown =
      this.secondaryNavigationLinkEsports.locator(".dropdown");
    this.dropdownItems = this.megaDropdown.locator("ul li");
  }

  async goto() {
    await this.page.goto("/");
    await this.homePage.primaryCtaClick();
  }

  async openMegaDropdownOnHover() {
    await this.secondaryNavigationLinkEsports.hover(); //Dynamic component
    await expect(this.dropdownItems.first()).toBeVisible({ timeout: 7000 }); //Anti flaky
    await expect(this.dropdownItems.first()).toBeEnabled(); //Correct content rendering Validation
  }

  async negativeCheck() {
    await expect(this.megaDropdown).toBeHidden(); //Negative assertion
  }
}
