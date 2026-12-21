# Promo Code at Checkout — Test Cases

Feature slug: `promo-code`
Source: requirement "Apply a promo code at checkout" (pasted into the craft-test-cases pipeline run).

## Locators (all `data-qa`)
| Name | Locator |
|------|---------|
| Promo input | `[data-qa="promo-input"]` |
| Apply button | `[data-qa="promo-apply"]` |
| Message line | `[data-qa="promo-message"]` |
| Order total | `[data-qa="order-total"]` |

## Open Questions (carried from parse-requirement)
- **OQ-1** What does `order-total` include (tax, shipping)? How does a test seed the cart to a given subtotal? Expected totals below assume `order-total = subtotal − discount` with no tax or shipping.
- **OQ-2** Rounding rule for discounts that do not land on whole cents (for example 10% off $50.01 = $45.009).
- **OQ-3** Message precedence for an expired, unknown or empty code when the subtotal is < $50.
- **OQ-4** Is `order-total` unchanged after a rejected apply? (Implied, not stated; asserted below as an assumption.)
- **OQ-5** If a valid code is active and a rejected code is then applied, is the first discount kept or removed?
- **OQ-6** Only one valid code (`SAVE10`) is known, so replacement between two different valid codes cannot be tested.
- **OQ-7** Case sensitivity and whitespace trimming of codes; whether a whitespace-only field counts as empty.

## Test Cases

### TC-1 — Valid code at the $50 boundary applies 10% off
- **Level:** E2E (needs the real UI wiring of input, button, message and total)
- **Steps:**
  1. Open checkout with the cart subtotal at $50.00 (seeding method: OQ-1).
  2. Enter `SAVE10` in the promo input.
  3. Click Apply.
- **Expected:** the message line shows "Promo code applied: 10% off." and `order-total` shows $45.00 (subtotal × 0.90, assuming OQ-1).
- **Data / locators:** subtotal 50.00; code `SAVE10`; `promo-input`, `promo-apply`, `promo-message`, `order-total`.

### TC-2 — Valid code below the minimum is rejected
- **Level:** E2E
- **Steps:**
  1. Open checkout with the cart subtotal at $49.99.
  2. Enter `SAVE10` in the promo input.
  3. Click Apply.
- **Expected:** the message line shows "Minimum order of $50 required." `order-total` is unchanged at $49.99 (OQ-4 assumption).
- **Data / locators:** subtotal 49.99; code `SAVE10`; `promo-input`, `promo-apply`, `promo-message`, `order-total`.

### TC-3 — Expired or unknown code is rejected (parameterized)
- **Level:** E2E (message wiring only; classification is covered at unit level in TC-7)
- **Steps:**
  1. Open checkout with the cart subtotal at $50.00.
  2. Enter `<code>` in the promo input.
  3. Click Apply.
- **Expected:** the message line shows "This promo code is not valid." `order-total` is unchanged at $50.00 (OQ-4 assumption).
- **Parameters:**

| Row | Code | Class |
|-----|------|-------|
| 1 | `SAVE10OLD` | expired |
| 2 | `FOOBAR` | unknown |

- **Data / locators:** subtotal 50.00; `promo-input`, `promo-apply`, `promo-message`, `order-total`.

### TC-4 — Empty field prompts for a code
- **Level:** E2E
- **Steps:**
  1. Open checkout with the cart subtotal at $50.00.
  2. Leave the promo input empty.
  3. Click Apply.
- **Expected:** the message line shows "Enter a promo code." `order-total` is unchanged at $50.00 (OQ-4 assumption).
- **Data / locators:** subtotal 50.00; empty input; `promo-input`, `promo-apply`, `promo-message`, `order-total`.

### TC-5 — Applying the same valid code twice does not stack discounts
- **Level:** E2E (needs real UI state across two applies)
- **Steps:**
  1. Open checkout with the cart subtotal at $50.00.
  2. Enter `SAVE10` and click Apply.
  3. Enter `SAVE10` again and click Apply.
- **Expected:** after both applies `order-total` shows $45.00, not a doubly discounted $40.50, and the message line shows "Promo code applied: 10% off."
- **Data / locators:** subtotal 50.00; code `SAVE10` twice; `promo-input`, `promo-apply`, `promo-message`, `order-total`.
- **Note:** this is the only replacement scenario that can be asserted today (OQ-6).

### TC-6 — Valid code active, then a rejected code applied (BLOCKED)
- **Level:** E2E
- **Status:** blocked on OQ-5 (and OQ-6). The expected result for the discount state is not defined, so it must not be implemented until the requirement is clarified.
- **Steps:**
  1. Open checkout with the cart subtotal at $50.00.
  2. Enter `SAVE10` and click Apply.
  3. Enter `FOOBAR` and click Apply.
- **Expected:** the message line shows "This promo code is not valid." **`order-total` is undefined (OQ-5).** The invariant that holds regardless is that at most one discount is active, so the total is either $45.00 or $50.00 and never anything else.
- **Data / locators:** subtotal 50.00; codes `SAVE10` then `FOOBAR`; `promo-input`, `promo-apply`, `promo-message`, `order-total`.

### TC-7 — Promo rule evaluation matrix (parameterized)
- **Level:** Unit. Pure business logic, and the cheapest place to cover every decision-table cell and boundary. **Flag:** no unit runner or promo module is visible in this repo, so the level needs human confirmation. If no unit layer is available, this matrix moves to a lower-level API or integration check, or the rows are pared down to E2E, which is a human decision.
- **Steps:**
  1. Evaluate the promo rule with `<code>` and `<subtotal>`.
- **Expected:** the outcome in the table below.
- **Parameters:**

| Row | Code | Subtotal | Expected outcome |
|-----|------|----------|------------------|
| 1 | `SAVE10` | 49.99 | rejected: "Minimum order of $50 required." |
| 2 | `SAVE10` | 50.00 | applied: 10% off, total 45.00, "Promo code applied: 10% off." |
| 3 | `SAVE10` | 50.01 | applied: 10% off, "Promo code applied: 10% off." Total rounding per OQ-2, so the amount is not asserted. |
| 4 | `SAVE10OLD` | 50.00 | rejected: "This promo code is not valid." |
| 5 | `FOOBAR` | 50.00 | rejected: "This promo code is not valid." |
| 6 | empty | 50.00 | rejected: "Enter a promo code." |
| 7 | `SAVE10OLD` | 49.99 | **PENDING OQ-3** (not valid vs minimum order) |
| 8 | `FOOBAR` | 49.99 | **PENDING OQ-3** |
| 9 | empty | 49.99 | **PENDING OQ-3** (likely "Enter a promo code.", unconfirmed) |

- **Data:** values exactly as in the table; rows 7 to 9 are not to be implemented as assertions until OQ-3 is answered.

### TC-8 — Code with leading and trailing spaces is trimmed and applies 10% off
- **Level:** E2E (needs the real input, button, message and total wiring; trimming of the entered value is observed through the UI result)
- **Steps:**
  1. Open checkout with the cart subtotal at $60.00 (seeding method: OQ-1).
  2. Enter ` SAVE10 ` (one leading and one trailing space) in the promo input.
  3. Click Apply.
- **Expected:** the code is treated as `SAVE10`: the message line shows "Promo code applied: 10% off." and `order-total` shows $54.00 (subtotal × 0.90, assuming OQ-1).
- **Data / locators:** subtotal 60.00; code ` SAVE10 ` (with surrounding spaces); `promo-input`, `promo-apply`, `promo-message`, `order-total`.
- **Note:** the trimming rule comes from the requester's instruction, not from the source requirement, so it partly resolves OQ-7. Case sensitivity and a whitespace-only field remain open.

## Coverage Checklist

| Rule | Covering case(s) | Rationale |
|------|------------------|-----------|
| R1: valid code and subtotal ≥ 50 → 10% off, total updated, applied message | TC-1, TC-7 (rows 2, 3) | TC-1 checks the UI result at the boundary. TC-7 covers the boundary and just above it. |
| R2: valid code and subtotal < 50 → minimum-order message | TC-2, TC-7 (row 1) | TC-2 checks the UI. TC-7 checks the just-below boundary in isolation. |
| R3: expired code → "not valid" | TC-3 (row 1), TC-7 (rows 4, 7) | TC-3 checks the UI message. TC-7 row 7 is pending OQ-3. |
| R4: unknown code → "not valid" | TC-3 (row 2), TC-7 (rows 5, 8) | TC-3 checks the UI message. TC-7 row 8 is pending OQ-3. |
| R5: empty field → "Enter a promo code." | TC-4, TC-7 (rows 6, 9) | TC-4 checks the UI. TC-7 row 9 is pending OQ-3. |
| R6: second code replaces the first, only one discount active | TC-5, TC-6 | TC-5 covers no stacking when the same code is repeated. **Partial gap:** replacement between two different valid codes is untestable (OQ-6), and TC-6 is blocked (OQ-5). |
| Input handling: surrounding whitespace in the code is trimmed (not a numbered rule; added by request, OQ-7) | TC-8 | TC-8 checks that a padded `SAVE10` on a $60 subtotal gets 10% off. |

### Gaps
- **R6 (partial):** replacement between two distinct valid codes cannot be covered until a second valid code is defined (OQ-6). The valid-then-rejected behavior in TC-6 is undefined until OQ-5 is answered.
- **Decision-table cells with subtotal < 50 and a non-valid code:** TC-7 rows 7 to 9 have no defined expected result until OQ-3 is answered.
- **Not covered, unspecified:** code case sensitivity and whitespace-only input (OQ-7; trimming of leading and trailing spaces around a valid code is covered by TC-8); rounding of the discounted total (OQ-2, partly); `order-total` composition (OQ-1).
