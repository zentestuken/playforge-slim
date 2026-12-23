import { assertTextEquals, assertVisible, assertHidden } from "../../assertions";
import { test } from "../../framework/fixtures/app.fixture";
import { HomePage } from "../../pages/HomePage";
import { LoginPage } from "../../pages/LoginPage";

const PASSWORD = 'test_course';
const WRONG = 'wrong_password';
 
const SIGN_IN_USER = 'lockout-a@test.example';
const WRONG_PASSWORD_USER = 'lockout-b@test.example';
const LOCKOUT_USER = 'lockout-c@test.example';
const LOCKED_USER = 'lockout-d@test.example';

test.skip("user can log in and see the success message @ui", async ({ page }) => {
  const homePage = await new HomePage(page).open();
  await homePage.header.openSignupLogin();

  const loginPage = new LoginPage(page);
  await loginPage.isOpened();
  await loginPage.login({ email: "test_epam_course@test.com", password: "test_course" });

  await homePage.isOpened();
  await assertVisible(homePage.loginSuccessMessage);
  await assertTextEquals(homePage.loginSuccessMessage, "You successfully logged in");
});

test("user can log in, log out, and see the login form again @ui", async ({ page }) => {
  const homePage = await new HomePage(page).open();
  await homePage.header.openSignupLogin();

  const loginPage = new LoginPage(page);
  await loginPage.isOpened();
  await loginPage.login({ email: "test_epam_course@test.com", password: "test_course" });

  await homePage.isOpened();
  await assertVisible(homePage.header.loggedInAs("test_epam_course"));
  await homePage.header.logoutCurrentUser();

  await loginPage.isOpened();
});

test("user sees an error when logging in with a wrong password @ui", async ({ page }) => {
  const homePage = await new HomePage(page).open();
  await homePage.header.openSignupLogin();

  const loginPage = new LoginPage(page);
  await loginPage.isOpened();
  await loginPage.login({ email: "test_epam_course@test.com", password: "wrong_password" });

  await assertVisible(loginPage.loginError);
});

test('five consecutive wrong passwords lock the account', async ({ page }) => {
  const homePage = await new HomePage(page).open();
  await homePage.header.openSignupLogin();

  const loginPage = new LoginPage(page);
  await loginPage.isOpened();
  for (let attempt = 0; attempt < 5; attempt++) {
    await loginPage.login({ email: LOCKOUT_USER, password: WRONG });
  }
  await assertTextEquals(loginPage.lockout, 'Account locked. Try again in 15 minutes.');
});
 
test('a locked account refuses the correct password', async ({ page }) => {
  const homePage = await new HomePage(page).open();
  await homePage.header.openSignupLogin();

  const loginPage = new LoginPage(page);
  await loginPage.isOpened();
  for (let attempt = 0; attempt < 5; attempt++) {
    await loginPage.login({ email: LOCKED_USER, password: WRONG });
  }
  await assertVisible(loginPage.lockout);
  await loginPage.login({ email: LOCKED_USER, password: PASSWORD });
  await assertTextEquals(loginPage.lockout, 'Account locked. Try again in 15 minutes.');
  await assertHidden(loginPage.accountMenu);
});
