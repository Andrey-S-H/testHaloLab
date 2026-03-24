import { Page, Locator, expect } from "@playwright/test";
import { HomePage } from "./homePage";

export class AuthModal {
  private page: Page;
  private homePage: HomePage;
  private loginModal: Locator;
  private submitButton: Locator;
  private emailValidationErrorText: Locator;
  private passwordValidationErrorText: Locator;
  private fieldEmail: Locator;
  private fieldPassword: Locator;
  private modalCloseButton: Locator;
  private loginform: Locator;
  private modalContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homePage = new HomePage(page);
    this.loginModal = page.getByRole("link", { name: "Login / Register" });
    this.loginform = page.locator("#loginform");
    this.modalContainer = page.locator(".modal_container");
    this.submitButton = this.modalContainer.getByRole("button", {
      name: "Sign in",
    });
    this.emailValidationErrorText = this.loginform.getByText(
      "Please enter correct email or username",
    );
    this.passwordValidationErrorText = this.loginform.getByText(
      "Please enter correct password",
    );
    this.fieldEmail = page.getByPlaceholder("Email address or username");
    this.fieldPassword = page.getByPlaceholder("Password");
    this.modalCloseButton = this.modalContainer
      .locator(".modal_close-btn")
      .first();
  }

  async goto() {
    await this.page.goto("/");
    await this.homePage.primaryCtaClick();
  }

  async validateRequiredFields() {
    await this.loginModal.click();
    await expect(this.loginform).toBeVisible();
    await this.submitButton.click();
    await expect(this.emailValidationErrorText).toBeVisible();
    await expect(this.passwordValidationErrorText).toBeVisible();
    await expect(this.emailValidationErrorText).toHaveText(
      "Please enter correct email or username",
    );
    await expect(this.passwordValidationErrorText).toHaveText(
      "Please enter correct password",
    );
    await this.modalCloseButton.click();
  }

  async validateIncorrectCredentials() {
    await this.loginModal.click();
    await expect(this.loginform).toBeVisible();
    await this.fieldEmail.click();
    await this.fieldEmail.fill("shulgin1777@gmail.com");
    await this.fieldPassword.click();
    await this.fieldPassword.fill("incorrectPassword");
    await this.submitButton.click();
    await expect(this.passwordValidationErrorText).toBeVisible();
    await expect(this.passwordValidationErrorText).toHaveText(
      "Please enter correct password",
    );
    await this.modalCloseButton.click();
  }

  async validateErrorPersistence() {
    await this.loginModal.click();
    await expect(this.loginform).toBeVisible();
    await this.submitButton.click();
    await expect(this.emailValidationErrorText).toBeVisible();
    await expect(this.passwordValidationErrorText).toBeVisible();
    await this.submitButton.click();
    await expect(this.emailValidationErrorText).toBeVisible();
    await expect(this.passwordValidationErrorText).toBeVisible();
    await this.fieldEmail.fill("validuser@example.com");
    await this.fieldPassword.fill("ValidPassword123");
    await expect(this.emailValidationErrorText).toBeHidden();
    await expect(this.passwordValidationErrorText).toBeHidden();
    await this.modalCloseButton.click();
  }

  async negativeCheck() {
    //There is no need to make amends before submitting
    await this.loginModal.click();
    await expect(this.loginform).toBeVisible();
    await expect(this.emailValidationErrorText).toBeHidden();
    await expect(this.passwordValidationErrorText).toBeHidden();
    await this.modalCloseButton.click();
  }
}
