import { expect } from "@playwright/test";

import { xPage } from "../framework/core/xPage";

export interface StackSignInCredentials {
  email: string;
  password: string;
}

export class StackSignInPage extends xPage {
  readonly path = "/login";
  readonly emailInput = this.$("[data-qa='login-email']");
  readonly passwordInput = this.$("[data-qa='login-password']");
  // Scope named data-qa="login-submit"; the live page exposes data-qa="login-button" instead.
  readonly submitButton = this.$("[data-qa='login-button']");
  // Scope named data-qa="login-error"; the live page has no data-qa for the error message.
  readonly errorMessage = this.$(".login-form form p");

  async isOpened(): Promise<void> {
    await expect(this.emailInput).toBeVisible();
    await expect(this.page).toHaveURL(/\/login$/);
  }

  async signIn(credentials: StackSignInCredentials): Promise<void> {
    await this.emailInput.fill(credentials.email);
    await this.passwordInput.fill(credentials.password);
    await this.submitButton.click();
  }
}
