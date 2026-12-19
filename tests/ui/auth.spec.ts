import { assertHidden, assertTextEquals, assertVisible } from "../../assertions";
import { getConfig } from "../../framework/config/env";
import { test, expect } from "../../framework/fixtures/app.fixture";
import { HomePage } from "../../pages/HomePage";
import { LoginPage } from "../../pages/LoginPage";

const WRONG_PASSWORD = "wrong_password";
const INCORRECT_CREDENTIALS_MESSAGE = "Your email or password is incorrect!";

function requireCredentials(): { email: string; password: string } {
  const { testPassword, testUsername } = getConfig();
  if (!testUsername || !testPassword) {
    throw new Error("TEST_USERNAME and TEST_PASSWORD must be set in .env");
  }
  return { email: testUsername, password: testPassword };
}

test("TC-1: valid login followed by logout returns to the login form @ui", async ({ page }) => {
  const credentials = requireCredentials();

  const loginPage = await new LoginPage(page).open();
  await assertVisible(loginPage.loginForm);

  await loginPage.login(credentials);

  const homePage = new HomePage(page);
  await homePage.isOpened();
  await assertVisible(homePage.header.logout);
  await assertHidden(loginPage.loginForm);

  await homePage.header.logoutCurrentUser();

  await loginPage.isOpened();
  await assertVisible(loginPage.loginForm);
});

test("TC-2: wrong password shows an error message @ui", async ({ page }) => {
  const { email } = requireCredentials();

  const loginPage = await new LoginPage(page).open();
  await loginPage.login({ email, password: WRONG_PASSWORD });

  await assertVisible(loginPage.loginError);
  await assertTextEquals(loginPage.loginError, INCORRECT_CREDENTIALS_MESSAGE);
  await loginPage.isOpened();
});

test('TC-99 error message styling', async ({ page }) => {
  await page.goto('/login');
  await page.waitForTimeout(3000);
  await expect(page.locator('css=div.error')).toBeVisible();
});
