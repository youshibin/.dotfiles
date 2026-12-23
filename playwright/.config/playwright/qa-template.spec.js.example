// @ts-check
const { test, expect } = require('@playwright/test');
const path = require('path');

// Set BASE_URL env var to target your local app, e.g.:
//   BASE_URL=http://localhost:3000 npx playwright test --config ~/.config/playwright/playwright.config.js
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// ---------------------------------------------------------------------------
// Standard auth helper — copy into feature specs that require login.
//
// IMPORTANT: waitForURL uses a NEGATIVE check (not on /login or /register)
// rather than listing expected post-login paths. This avoids a subtle bug:
// if the app redirects to /dashboard but the check only lists /workout and
// /progress, tryLogin returns false even though login succeeded, a session
// cookie is set, and the next tryLogin call finds /login middleware-redirected
// to /dashboard with no email input — causing a 40 s timeout.
// ---------------------------------------------------------------------------
async function tryLogin(page, email, password) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/password/i).fill(password);
  await page.getByRole('button', { name: /sign in/i }).click();
  try {
    await page.waitForURL(
      (url) => !url.pathname.startsWith('/login') && !url.pathname.startsWith('/register'),
      { timeout: 8_000 },
    );
    return true;
  } catch {
    return false;
  }
}

test.describe('QA smoke test', () => {
  /** @type {string[]} */
  const consoleErrors = [];
  /** @type {string[]} */
  const networkFailures = [];

  test.beforeEach(async ({ page }) => {
    consoleErrors.length = 0;
    networkFailures.length = 0;

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
      if (msg.type() === 'warning') console.warn('[BROWSER WARN]', msg.text());
    });

    page.on('requestfailed', (req) => {
      networkFailures.push(`${req.failure()?.errorText} — ${req.url()}`);
    });

    page.on('pageerror', (err) => {
      consoleErrors.push(`Uncaught exception: ${err.message}`);
    });
  });

  test('homepage loads without errors', async ({ page }) => {
    const response = await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    // Capture screenshot as evidence
    const ts = Date.now();
    await page.screenshot({
      path: path.join('bugs', `${ts}-homepage.png`),
      fullPage: true,
    });

    // FAIL conditions per PLAYWRIGHT_GUIDELINES.md
    expect(response?.status(), 'Homepage returned non-2xx').toBeLessThan(400);
    expect(consoleErrors, `Console errors: ${consoleErrors.join('; ')}`).toHaveLength(0);
    expect(networkFailures, `Network failures: ${networkFailures.join('; ')}`).toHaveLength(0);
  });

  // ---------------------------------------------------------------------------
  // Add scenario-specific tests below. Copy the pattern above:
  //   1. navigate / interact
  //   2. screenshot with descriptive name
  //   3. assert no console errors / network failures
  //   4. assert expected UI state
  // ---------------------------------------------------------------------------
});
