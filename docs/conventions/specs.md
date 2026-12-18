# Spec Conventions
- Selectors come from page objects or components. Do not write inline locators in a spec.
- Use condition-based waits only. Do not use fixed sleeps.
- Each test is independent: it does not rely on execution order or on state left by another test.
- New locators in page objects and components use `data-qa` when the element has one. Otherwise use another stable locator (role, label, or text).
