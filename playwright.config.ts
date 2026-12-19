import { defineConfig } from '@playwright/test'

const published = process.env.C4P_PAGES_URL
const baseURL = published
  ? published.replace(/\/?$/, '/')
  : 'http://127.0.0.1:4179/c4p/'

export default defineConfig({
  testDir: './e2e',
  reporter: process.env.CI ? [['line'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: published
    ? undefined
    : {
        command:
          'npm run preview -- --host 127.0.0.1 --port 4179 --strictPort --bypass-lock',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
})
