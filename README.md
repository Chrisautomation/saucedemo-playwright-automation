# SauceDemo Playwright Automation

An evolving UI automation portfolio project built with Playwright and TypeScript for the public [SauceDemo](https://www.saucedemo.com/) training application.

## Current coverage

- Successful login for `standard_user`
- Inventory page URL and heading verification
- Verification that all six inventory products load

## Tools

- Playwright Test
- TypeScript
- Chromium
- HTML reporting
- Trace, screenshot, and video capture on failure

## Run locally

```bash
npm install
npx playwright install chromium
npm test
```

To watch the browser during execution:

```bash
npm run test:headed
```

## Status

Initial test implementation. Additional authentication, sorting, cart, checkout, and API-assisted scenarios will be added incrementally.
