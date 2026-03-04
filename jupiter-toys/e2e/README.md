# Jupiter Toys E2E

Setup and run Playwright tests for Jupiter Toys.

Prerequisites:
- Node.js (recommended >= 16)

Install dependencies and browsers:

```powershell
cd jupiter-toys/e2e
npm install
npx playwright install
```

Run tests:

```powershell
npm run test
```

Notes:
- Tests run across Chromium, Firefox and WebKit as configured in `playwright.config.ts`.
- If you want headed mode: `npx playwright test --headed`.
