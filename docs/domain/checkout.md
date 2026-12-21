# Domain — Checkout
 
## Actors
- **Guest shopper** — can browse and reach checkout; cannot save payment details.
- **Signed-in shopper** — has an account; saved addresses and order history apply.
 
## Terms
- **Subtotal** — the sum of all line items, before discounts, shipping, and tax.
- **Order total** — the amount the shopper pays: subtotal minus discounts, plus shipping and tax.
- **Promo code** — text a shopper enters in the checkout promo field (`data-qa="promo-input"`) and submits with Apply (`data-qa="promo-apply"`) to request a discount; the outcome is shown in the message line (`data-qa="promo-message"`).
- **Valid promo code** — a code that grants a discount; the only one known is `SAVE10`, which gives 10% off the subtotal.
- **Expired promo code** — a code that once granted a discount and no longer does; `SAVE10OLD` is the known example, and it is rejected the same way as an unknown code.
- **Unknown promo code** — any code that is not a valid or expired code; `FOOBAR` is the known example.
- **Minimum order threshold** — the subtotal of $50 or more that a valid promo code needs before its discount applies; a subtotal of exactly $50 qualifies.
- **Active discount** — the single promo discount currently reducing the order total; at most one exists at a time.
 
## Rules
- An order must contain at least one line item before checkout can start.
- Valid promo code and subtotal ≥ $50 → order total becomes the subtotal minus 10% of it, and the message reads "Promo code applied: 10% off."
- Valid promo code and subtotal < $50 → code is rejected and the message reads "Minimum order of $50 required."
- Expired or unknown promo code → code is rejected and the message reads "This promo code is not valid."
- Apply clicked with an empty promo field → the message reads "Enter a promo code."
- A second promo code applied → it replaces the first, so only one discount is ever active.
- Promo code entered with leading or trailing spaces (for example ` SAVE10 `) → the spaces are trimmed and the code is treated as entered without them, so ` SAVE10 ` on a $60 subtotal gives 10% off. Source: the requester's instruction behind TC-8, not the original requirement.
 
## Open questions
- What does the order total include (tax, shipping) when a promo code is applied, and how does a test seed the cart to a given subtotal? The test cases assume order total = subtotal − discount with no tax or shipping, which differs from the Order total term above.
- What is the rounding rule when 10% off does not land on whole cents (for example $50.01)?
- Which message wins for an expired, unknown, or empty code when the subtotal is < $50?
- Is the order total unchanged after a rejected apply? Implied by the requirement, not stated.
- If a valid code is active and a rejected code is then applied, is the first discount kept or removed?
- Only `SAVE10` is known as a valid code, so replacement between two different valid codes cannot be specified.
- Are promo codes case-sensitive, and does a whitespace-only field count as empty? (Trimming of leading and trailing spaces around a code is now covered by the rule above.)
