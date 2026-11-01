import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/',
  fullyParallel: true,
  globalTimeout: 60 * 60 * 1000,
  reporter: 'html',
  use: {
    baseURL: 'https://cineplex.md',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
