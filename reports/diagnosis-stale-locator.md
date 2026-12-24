# Diagnosis: stale-locator

Spec: `tests/stale-locator.spec.ts` (imports no page objects)
Page: https://automationexercise.com/login (checked 2026-12-24)

## Reproduction

`npx playwright test tests/stale-locator.spec.ts`: **failed** (exit code 1, 1 failed, 33.7s).
`Test timeout of 30000ms exceeded`, `locator.click` waiting for `[data-qa="login-submit"]`
at line 7. This matches the supplied output.

## Locator check

Counts come from evaluating each selector on the freshly loaded page. Nothing was typed,
clicked or submitted.

| Locator | Match count | Snapshot element or absent |
| --- | --- | --- |
| `[data-qa="login-email"]` | 1 | textbox "Email Address" (ref e44) |
| `[data-qa="login-password"]` | 1 | textbox "Password" (ref e45) |
| `[data-qa="login-submit"]` | 0 | absent |
| `[data-qa="login-error"]` | 0 | absent (before submit) |

Comparison selectors, not used by the spec:

| Locator | Match count | Snapshot element or absent |
| --- | --- | --- |
| `[data-qa="login-button"]` | 1 | button "Login" (ref e46) |
| `.login-form form p` | 0 | absent (before submit) |

## Most likely cause

Line 7 uses a locator that matches nothing. The Login button is
`<button type="submit" data-qa="login-button">`, not `login-submit`.

## Alternatives ruled out

- **Page did not load, or the wrong page:** the email and password locators each match once,
  and the failure snapshot shows both fields filled.
- **Slow page:** the button is in the DOM, but the spec's selector still matches nothing.
- **Consent dialog blocking the click:** the call log stops at `waiting for locator`, so
  Playwright never found an element to click.

## Further risks, not yet observed failing

- **Line 8:** `[data-qa="login-error"]` is expected to be absent before submit, so today's count
  proves nothing about it. `reports/locator-confirmation-stack-sign-in.md` (2026-12-23) records
  count 0 after a wrong-password submit too, with the message at `.login-form form p`.
  `pages/LoginPage.ts` uses that selector.
- **Consent dialog:** it appears on this page (ref e75 and the failure snapshot). The handler
  that dismisses it is installed by `xPage.open()`, which this spec bypasses by using `page`
  directly. It may block the click once the locator is corrected.
