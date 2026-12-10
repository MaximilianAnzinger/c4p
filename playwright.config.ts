import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4179/c4p/'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4179 --strictPort --bypass-lock',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
})
