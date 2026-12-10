import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4179/c4p/'
const localFeed = 'http://127.0.0.1:4180/feed.ics'
const catalogUrl = baseURL + 'calendar/v1.json'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, browserName: 'chromium' },
  webServer: [{
    command: 'npm run preview -- --host 127.0.0.1 --port 4179 --strictPort --bypass-lock',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  }, ...(process.env.VITE_CALENDAR_FEED_URL === localFeed ? [{
    command: process.env.C4P_TEST_DOCKER === '1'
      ? 'docker run --rm --network host -e PORT -e CATALOG_URL c4p-feed:test'
      : 'node feed/server.ts',
    env: { PORT: '4180', CATALOG_URL: catalogUrl },
    url: localFeed,
    reuseExistingServer: false,
  }] : [])],
})
