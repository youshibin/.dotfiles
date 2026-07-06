// @ts-check
// No import needed — playwright resolves its own types at runtime

/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
  testDir: process.cwd(),
  timeout: 30_000,
  retries: 0,
  reporter: 'list',
  use: {
    headless: true,
    baseURL: process.env.BASE_URL,
    viewport: { width: 1280, height: 800 },
    screenshot: 'on',
    video: 'on',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
  outputDir: 'bugs/',
};
