# Locator Confirmation — stack-sign-in

Page: https://automationexercise.com/login (checked 2026-12-23)

| Scope locator | Result | Replacement | Snapshot element |
| --- | --- | --- | --- |
| `[data-qa="login-email"]` | confirmed (count 1) | none | textbox "Email Address" (first form, ref e44) |
| `[data-qa="login-password"]` | confirmed (count 1) | none | textbox "Password" (ref e45) |
| `[data-qa="login-submit"]` | not found (count 0) | `[data-qa='login-button']` (count 1, keeps the `data-qa` convention) | button "Login" (ref e46) |
| `[data-qa="login-error"]` | not found (count 0), also after submitting the wrong password | `.login-form form p` (count 1 after submit). The page has no `data-qa` for the error, so the replacement lives in the page object | paragraph "Your email or password is incorrect!" (ref f19e46), `<p style="color: red;">` |
