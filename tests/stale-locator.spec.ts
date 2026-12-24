import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test('a wrong password is rejected with a message', async ({ page }) => {
  const loginPage = await new LoginPage(page).open();
  await loginPage.login({ email: 'test_epam_course@test.com', password: 'wrong_password' });
  await expect(loginPage.loginError).toHaveText('Your email or password is incorrect!');
});
