import { defineConfig } from '@playwright/test'

const published = process.env.C4P_PAGES_URL
const baseURL = published ? published.replace(/\/?$/, '/') : 'http://127.0.0.1:4179/c4p/'
const localFeed = 'http://127.0.0.1:4180/feed.ics'
const servers = [{
  command: 'npm run preview -- --host 127.0.0.1 --port 4179 --strictPort --bypass-lock',
  url: baseURL,
  reuseExistingServer: !process.env.CI,
}]

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, browserName: 'chromium' },
  webServer: published ? undefined : [
    ...servers,
    ...(process.env.VITE_CALENDAR_FEED_URL === localFeed ? [{
      command: process.env.C4P_TEST_DOCKER === '1'
        ? 'docker run --rm --network host -e PORT -e CATALOG_URL c4p-feed:test'
        : 'go -C feed run .',
      env: { PORT: '4180', CATALOG_URL: baseURL + 'calendar/v2.json' },
      url: localFeed,
      reuseExistingServer: false,
    }] : []),
  ],
})
