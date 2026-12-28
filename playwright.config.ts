import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);
const chrome = devices["Desktop Chrome"];

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  use: { baseURL: "http://localhost:8787", trace: "on-first-retry" },
  projects: [
    { name: "360", use: { ...chrome, viewport: { width: 360, height: 740 } } },
    { name: "768", use: { ...chrome, viewport: { width: 768, height: 1024 } } },
    {
      name: "1440",
      use: { ...chrome, viewport: { width: 1440, height: 900 } },
    },
  ],
  // Tests the built site through Cloudflare's local runtime, so routing and
  // 404s behave as they do in production.
  webServer: {
    command: "npm run start",
    url: "http://localhost:8787/api/health",
    reuseExistingServer: !isCI,
  },
});
