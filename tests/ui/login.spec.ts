import { assertVisible } from "../../assertions";
import { getConfig } from "../../framework/config/env";
import { test } from "../../framework/fixtures/app.fixture";
import { HomePage } from "../../pages/HomePage";
import { LoginPage } from "../../pages/LoginPage";

test("registered user can log in and sees the success label @ui", async ({ page }) => {
  const { testPassword, testUsername } = getConfig();
  if (!testUsername || !testPassword) {
    throw new Error("TEST_USERNAME and TEST_PASSWORD must be set in .env");
  }

  const homePage = await new HomePage(page).open();
  await homePage.header.openSignupLogin();

  const loginPage = new LoginPage(page);
  await loginPage.isOpened();
  await loginPage.login({ email: testUsername, password: testPassword });

  await homePage.isOpened();
  await assertVisible(homePage.header.loggedInAs(testUsername.slice(0, testUsername.indexOf("@"))));
});
