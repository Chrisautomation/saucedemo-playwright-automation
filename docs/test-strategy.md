# Test Strategy

## Objective

Provide fast, repeatable regression coverage for the highest-risk customer journey in SauceDemo: authentication, product discovery, cart management, and checkout.

## Approach

The suite uses risk-based end-to-end checks rather than attempting to automate every possible combination. It prioritizes access control, data consistency, required-field validation, price calculations, and successful order completion.

## In scope

- Successful and unsuccessful authentication
- Required login fields
- Session protection after logout
- Inventory availability and sorting
- Product detail consistency
- Adding and removing products from the cart
- Required checkout fields
- Checkout cancellation
- Item subtotal, tax, final total, and order confirmation

## Out of scope

- Payment-provider integration
- Account creation and password recovery
- Backend, database, security, accessibility, and performance testing
- Exhaustive browser and device coverage
- Testing SauceDemo infrastructure outside the visible user workflow

## Test data

The suite uses the public training accounts supplied by SauceDemo and fictional checkout data. Test data is centralized in `tests/data/test-data.ts` to keep the scenarios consistent and easy to maintain.

## Execution and evidence

- Primary target: desktop Chrome
- Local execution: `npm test`
- Continuous integration: GitHub Actions on pushes and pull requests
- HTML report generated after each run
- Trace, screenshot, and video retained on failure

## Entry criteria

- SauceDemo is reachable
- The public training credentials are available
- Playwright and Chromium are installed

## Exit criteria

- TypeScript compilation succeeds
- All 15 automated scenarios pass
- No unresolved high-severity regression blocks the purchase journey

## Limitations

SauceDemo is a public external training application. Test results can be affected by availability or changes outside this repository. This is an independent portfolio project and is not affiliated with Sauce Labs.
