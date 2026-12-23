# Test Cases — Sign-in Lockout

Implemented by `tests/ui/login.spec.ts`, using `pages/LoginPage.ts`.

## Test Accounts
The correct password is `test_course` and the wrong password is always `wrong_password`. TC-1 and TC-2 share the course account; each lockout case uses its own account, so no lockout case depends on state another case left behind.

| Account | Used by |
| --- | --- |
| `test_epam_course@test.com` | TC-1, TC-2 |
| `lockout-c@test.example` | TC-3 |
| `lockout-d@test.example` | TC-4 |

## Test Cases
Every case starts on the home page and opens the login page through the header's Signup / Login link; the login page counts as open when the signup name field and the login email field are visible and the URL ends in `/login`.

| ID | Title | Level | Steps | Expected result | Test data |
| --- | --- | --- | --- | --- | --- |
| TC-1 | Valid credentials sign the shopper in, and logout returns to the login form | E2E | Open the login page, submit valid credentials, then log out from the header | The home page opens and the header shows `Logged in as test_epam_course`; after logout the login page is open again | `test_epam_course@test.com` / `test_course` |
| TC-2 | A wrong password is rejected | E2E | Open the login page, submit a wrong password | The login error (`.login-form form p`) is visible | `test_epam_course@test.com` / `wrong_password` |
| TC-3 | Five consecutive wrong passwords lock the account | E2E | Open the login page, submit a wrong password five times | `data-qa="login-lockout"` reads `Account locked. Try again in 15 minutes.` | `lockout-c@test.example` / `wrong_password` |
| TC-4 | A locked account refuses the correct password | E2E | Open the login page, submit a wrong password five times, check the lockout message is visible, then submit the correct password | `data-qa="login-lockout"` reads `Account locked. Try again in 15 minutes.` and the account menu (`data-qa="account-menu"`) is not visible | `lockout-d@test.example` / `wrong_password`, then `test_course` |

## Coverage Checklist
| Rule | Covered by | Rationale |
| --- | --- | --- |
| Valid credentials sign the shopper in | TC-1 | Happy path asserted on the `Logged in as` header label, plus logout back to the login form |
| A wrong password is rejected with a message | TC-2 | Asserts the error is visible; the message text is not asserted |
| Five consecutive failures lock the account | TC-3 | Boundary of the lockout rule, exact message text asserted |
| A locked account refuses even the correct password | TC-4 | The lock must outrank valid credentials |

## Not Covered
- The spec also holds a skipped test (`test.skip`) for the post-login success message `You successfully logged in`. It is not part of this case set while it stays skipped.
