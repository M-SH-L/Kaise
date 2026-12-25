import { defineConfig } from '@playwright/test';

// Set CHROMIUM_PATH to use a browser that is already installed.
const executablePath = process.env['CHROMIUM_PATH'];

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: Boolean(process.env['CI']),
  reporter: process.env['CI'] ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4321',
    ...(executablePath ? { launchOptions: { executablePath } } : {}),
    viewport: { width: 320, height: 640 },
  },
  // Serves dist the way Cloudflare does, so the headers in public/_headers apply.
  webServer: {
    command: 'pnpm exec wrangler pages dev dist --port 4321 --compatibility-date 2026-12-01',
    url: 'http://localhost:4321/en/',
    reuseExistingServer: !process.env['CI'],
  },
});
