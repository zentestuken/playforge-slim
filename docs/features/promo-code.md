# Feature — Promo Code
 
## Requirement
Apply a promo code at checkout:
- The checkout page has a promo-code field (data-qa="promo-input"), an Apply
  button (data-qa="promo-apply"), a message line (data-qa="promo-message"),
  and an order-total line (data-qa="order-total") showing the current total.
- A valid code (SAVE10) applied when the order subtotal is >= $50 gives 10% off
  the subtotal: order-total updates to the discounted total and promo-message
  shows "Promo code applied: 10% off."
- A valid code applied when the subtotal is < $50 is rejected with the message
  "Minimum order of $50 required."
- An expired code (SAVE10OLD) or an unknown code (FOOBAR) shows the message
  "This promo code is not valid."
- Applying with the field empty shows the message "Enter a promo code."
- Applying a second code replaces the first; only one discount is ever active.
 
## Test Cases
Source: `test-cases/promo-code.md`. Open questions OQ-1 to OQ-7 are recorded in `docs/domain/checkout.md`.
 
| ID | Title | Level | Expected result | Test data |
| --- | --- | --- | --- | --- |
| TC-1 | Valid code at the $50 boundary applies 10% off | E2E | Message "Promo code applied: 10% off." and `order-total` $45.00 (assumes OQ-1) | subtotal 50.00; `SAVE10` |
| TC-2 | Valid code below the minimum is rejected | E2E | Message "Minimum order of $50 required."; `order-total` unchanged at $49.99 (OQ-4 assumption) | subtotal 49.99; `SAVE10` |
| TC-3 | Expired or unknown code is rejected (parameterized) | E2E | Message "This promo code is not valid."; `order-total` unchanged at $50.00 (OQ-4 assumption) | subtotal 50.00; row 1 `SAVE10OLD` (expired), row 2 `FOOBAR` (unknown) |
| TC-4 | Empty field prompts for a code | E2E | Message "Enter a promo code."; `order-total` unchanged at $50.00 (OQ-4 assumption) | subtotal 50.00; empty input |
| TC-5 | Applying the same valid code twice does not stack discounts | E2E | `order-total` $45.00, not $40.50; message "Promo code applied: 10% off." | subtotal 50.00; `SAVE10` twice |
| TC-6 | Valid code active, then a rejected code applied (BLOCKED) | E2E | Message "This promo code is not valid."; `order-total` undefined (OQ-5), either $45.00 or $50.00 and never anything else | subtotal 50.00; `SAVE10` then `FOOBAR` |
| TC-7 | Promo rule evaluation matrix (parameterized) | Unit (level needs human confirmation: no unit runner or promo module in repo) | Rows 1 to 6 per outcome table in `test-cases/promo-code.md`; rows 7 to 9 pending OQ-3; row 3 amount not asserted (OQ-2) | 9 rows of code and subtotal: `SAVE10` at 49.99, 50.00, 50.01; `SAVE10OLD`, `FOOBAR`, empty at 50.00 and 49.99 |
| TC-8 | Code with leading and trailing spaces is trimmed and applies 10% off | E2E | Code treated as `SAVE10`: message "Promo code applied: 10% off." and `order-total` $54.00 (assumes OQ-1) | subtotal 60.00; ` SAVE10 ` (with surrounding spaces) |
 
## Coverage Checklist
| Rule | Covered by | Rationale |
| --- | --- | --- |
| R1: valid code and subtotal ≥ 50 → 10% off, total updated, applied message | TC-1, TC-7 (rows 2, 3) | TC-1 checks the UI result at the boundary. TC-7 covers the boundary and just above it. |
| R2: valid code and subtotal < 50 → minimum-order message | TC-2, TC-7 (row 1) | TC-2 checks the UI. TC-7 checks the just-below boundary in isolation. |
| R3: expired code → "not valid" | TC-3 (row 1), TC-7 (rows 4, 7) | TC-3 checks the UI message. TC-7 row 7 is pending OQ-3. |
| R4: unknown code → "not valid" | TC-3 (row 2), TC-7 (rows 5, 8) | TC-3 checks the UI message. TC-7 row 8 is pending OQ-3. |
| R5: empty field → "Enter a promo code." | TC-4, TC-7 (rows 6, 9) | TC-4 checks the UI. TC-7 row 9 is pending OQ-3. |
| R6: second code replaces the first, only one discount active | TC-5, TC-6 | TC-5 covers no stacking when the same code is repeated. Partial gap: replacement between two different valid codes is untestable (OQ-6), and TC-6 is blocked (OQ-5). |
| Input handling: surrounding whitespace in the code is trimmed (not a numbered rule; added by request, OQ-7) | TC-8 | TC-8 checks that a padded `SAVE10` on a $60 subtotal gets 10% off. |
 
Gaps:
- **R6 (partial):** replacement between two distinct valid codes cannot be covered until a second valid code is defined (OQ-6). The valid-then-rejected behavior in TC-6 is undefined until OQ-5 is answered.
- **R3 to R5 with subtotal < 50:** TC-7 rows 7 to 9 have no defined expected result until OQ-3 is answered.
- **Unspecified, not covered:** code case sensitivity and whitespace-only input (OQ-7; trimming of leading and trailing spaces around a valid code is covered by TC-8); rounding of the discounted total (OQ-2, partly); `order-total` composition (OQ-1).
 
## Implementation Status
No spec in the repository names this feature. The only `TC-n` matches are in `tests/ui/auth.spec.ts`, which belongs to the Authentication feature, so they do not count.
 
| Case | Spec file and test name | Status |
| --- | --- | --- |
| TC-1 | none | not implemented |
| TC-2 | none | not implemented |
| TC-3 | none | not implemented |
| TC-4 | none | not implemented |
| TC-5 | none | not implemented |
| TC-6 | none (blocked on OQ-5) | not implemented |
| TC-7 | none (level pending human confirmation) | not implemented |
| TC-8 | none | not implemented |
