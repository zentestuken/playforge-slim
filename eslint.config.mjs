import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: [
      'node_modules/**',
      'allure-report/**',
      'allure-results/**',
      'playwright-report/**',
      'test-results/**',
      '.playwright/**',
      '.playwright-mcp/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    ...playwright.configs['flat/recommended'],
    files: ['**/*.ts'],
    // playwright/no-raw-locators is opt-in and intentionally left off:
    // page objects own locators in this project.
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-raw-locators': 'off',
      // Assertions go through custom helpers (assertions/), not bare expect().
      'playwright/expect-expect': 'off',
    },
  },
  {
    // assertions/ calls expect through a factory, `currentExpect()(locator)`,
    // which valid-expect misreads as `expect()` with no arguments.
    files: ['assertions/**/*.ts'],
    rules: { 'playwright/valid-expect': 'off' },
  },
  prettier,
);
