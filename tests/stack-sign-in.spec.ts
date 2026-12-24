import { assertTextEquals, assertVisible } from "../assertions";
import { test } from "../framework/fixtures/app.fixture";
import { StackSignInPage } from "../pages/stack-sign-in.page";

const credentials = {
  email: "test_epam_course@test.com",
  password: "wrong_password"
};
const expectedError = "Your email or password is incorrect!";

test("TC-1: user sees an error when logging in with a wrong password @ui", async ({ page }) => {
  const signInPage = await new StackSignInPage(page).open();

  await signInPage.signIn(credentials);

  await assertVisible(signInPage.errorMessage);
  await assertTextEquals(signInPage.errorMessage, expectedError);
});
