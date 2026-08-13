# SauceDemo Playwright Automation

[![Playwright tests](https://github.com/Chrisautomation/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Chrisautomation/saucedemo-playwright-automation/actions/workflows/playwright.yml)

A risk-based UI automation portfolio project built with Playwright and TypeScript for the public [SauceDemo](https://www.saucedemo.com/) e-commerce training application.

This project turns the most important workflows from my [manual SauceDemo QA portfolio](https://github.com/Chrisautomation/saucedemo-manual-qa-portfolio) into maintainable automated regression checks.

## Quality objective

Detect regressions that could prevent a user from signing in, finding a product, managing a cart, or completing an order. The suite combines positive paths, negative validation, access control, data consistency, and price verification.

## Automated coverage

| Area | Automated checks |
| --- | ---: |
| Authentication and session protection | 5 |
| Inventory and product details | 4 |
| Shopping cart | 2 |
| Checkout | 4 |
| **Total** | **15** |

Representative scenarios include:

- Successful login and locked-user rejection
- Required username and password validation
- Protected-page access after logout
- Complete inventory and price/name sorting
- Product detail consistency
- Adding and removing cart items
- Required checkout-field validation
- Checkout cancellation and preserved cart state
- Subtotal, tax, final total, and order confirmation

See the full [test strategy](docs/test-strategy.md) and the latest verified [test execution report](docs/test-results.md).

## Technical design

- Playwright Test with TypeScript
- Page Object Model for reusable UI behavior
- Centralized users, products, and checkout data
- Role- and `data-test`-based locators
- Independent scenarios with a clean browser context
- HTML reporting plus trace, screenshot, and video on failure
- GitHub Actions execution on pushes and pull requests
- TypeScript validation before browser execution

## Project structure

```text
.
├── .github/workflows/playwright.yml
├── docs/
│   ├── test-results.md
│   └── test-strategy.md
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── tests/
│   ├── data/test-data.ts
│   ├── helpers/session.ts
│   ├── authentication.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── inventory.spec.ts
├── playwright.config.ts
└── package.json
```

## Run locally

Requirements: Node.js 20 or later.

```bash
npm ci
npx playwright install chromium
npm run typecheck
npm test
```

Useful commands:

```bash
npm run test:headed
npm run test:debug
npm run test:ui
npm run report
```

## Engineering decisions

- The suite targets desktop Chrome for a fast and reliable regression signal; broader browser coverage would be added according to product analytics and risk.
- High-value user journeys are automated first instead of duplicating every manual test.
- Exact product and price assertions verify business data, not only page navigation.
- Negative scenarios verify clear validation and session boundaries.
- Failure artifacts are retained to make debugging reproducible.

## Portfolio note

This is an independent, self-directed training project created to demonstrate practical QA automation skills. It does not represent commercial work for Sauce Labs and does not claim production access or internal system knowledge.
