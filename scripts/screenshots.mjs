import { chromium } from '@playwright/test'
import { preview } from 'vite'

const pages = {
  home: '',
  search: 'search/?q=ICSE',
  map: 'search/?view=map',
  conferences: 'conferences/',
  edition: 'conferences/icer/icer-2027/',
  call: 'calls/icer-2027-research-papers/',
}

const browser = await chromium.launch()
try {
  for (const [side, outDir] of [
    ['before', '.baseline/dist'],
    ['after', 'dist'],
  ]) {
    const server = await preview({
      build: { outDir },
      preview: { host: '127.0.0.1', port: 4178, strictPort: true },
    })
    try {
      const page = await browser.newPage()
      await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
      for (const width of [1280, 390]) {
        await page.setViewportSize({ width, height: 900 })
        for (const [name, path] of Object.entries(pages)) {
          const response = await page.goto('http://127.0.0.1:4178/c4p/' + path)
          if (!response.ok()) throw Error('Cannot capture ' + path)
          await page.evaluate('document.fonts.ready')
          await page.screenshot({
            path: 'screenshots/' + name + '-' + width + '-' + side + '.png',
            animations: 'disabled',
          })
        }
      }
      await page.close()
    } finally {
      await server.close()
    }
  }
} finally {
  await browser.close()
}
