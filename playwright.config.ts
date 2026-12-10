import { defineConfig } from '@playwright/test'

const published = process.env.C4P_PAGES_URL
const baseURL = published
  ? published.replace(/\/?$/, '/')
  : 'http://127.0.0.1:4179/c4p/'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, browserName: 'chromium' },
  webServer: published
    ? undefined
    : {
        command:
          'npm run preview -- --host 127.0.0.1 --port 4179 --strictPort --bypass-lock',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
})
