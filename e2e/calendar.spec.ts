import { expect, test } from '@playwright/test'
import ICAL from 'ical.js'
import { filterEvents } from '../src/calendar.ts'
import { calendarEvents } from '../src/calendar-data.ts'

const localFeed = 'http://127.0.0.1:4180/feed.ics'
test.use({ timezoneId: 'Europe/Berlin' })

test('calendar dates are navigable with a keyboard and include the organizer cutoff', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
  await page.goto('./')
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Calendar' }).click()
  await expect(page.getByRole('heading', { name: 'December 2026' })).toBeVisible()
  await page.getByRole('button', { name: 'Next month', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'January 2027' })).toBeVisible()
  const day = page.getByRole('button', { name: /12 January 2027, .*events?/ })
  await day.focus()
  await day.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('link', { name: /Required abstract.*Computing education research/ })).toBeVisible()
  await expect(dialog.getByText(/11 Jan 2027.*23:59 AoE/).first()).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(day).toBeFocused()
  await page.getByRole('button', { name: 'Today' }).click()
  await expect(page.getByRole('heading', { name: 'December 2026' })).toBeVisible()
})

test('phone agenda lists a workshop and its host once and retains filters on reload', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('calendar/?month=2026-08&dates=attendance')
  await expect(page.getByRole('button', { name: 'Agenda' })).toHaveAttribute('aria-pressed', 'true')
  await page.locator('summary').filter({ hasText: 'Filters' }).click()
  await page.getByRole('checkbox', { name: 'ICER', exact: true }).check()
  await page.getByRole('checkbox', { name: 'Workshop paper', exact: true }).check()
  await page.getByRole('checkbox', { name: 'Work in progress', exact: true }).check()
  await page.reload()
  await expect(page.getByRole('link', { name: /ICER 2026 · Conference/ })).toHaveCount(1)
  await expect(page.getByRole('link', { name: /Work in Progress Workshop · ICER 2026/ })).toHaveCount(1)
  await expect(page.getByRole('heading', { name: /Tuesday, 11 August/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /ITiCSE.*Conference/ })).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('subscription configuration on the published route @rollout', async ({ page }) => {
  await page.goto('calendar/?venue=icer&view=agenda&month=2027-01')
  await expect(page.getByRole('heading', { name: 'Calendar', exact: true })).toBeVisible()
  const open = page.getByRole('link', { name: 'Open in calendar app' })
  const endpoint = process.env.VITE_CALENDAR_FEED_URL
  if (endpoint) {
    const url = new URL(endpoint)
    url.search = 'venue=icer'
    await expect(open).toHaveAttribute('href', url.href.replace(/^https?:/, 'webcal:'))
  } else {
    await expect(open).toHaveCount(0)
    await expect(page.getByText('Subscriptions are currently unavailable.')).toBeVisible()
  }
})

test('the copied subscription URL retrieves matching dates beyond the displayed month', async ({ page, request }) => {
  test.skip(process.env.VITE_CALENDAR_FEED_URL !== localFeed, 'Uses the local feed fixture')
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async () => { throw new Error('Clipboard unavailable') } },
  }))
  await page.goto('calendar/?month=2027-01&venue=icer&venue=iticse&topic=Computing+education&type=Research+paper&dates=required')
  const copy = page.getByRole('button', { name: 'Copy subscription link' })
  await copy.click()
  const manual = page.getByRole('textbox', { name: 'Subscription link' })
  const url = new URL(await manual.inputValue())
  expect(url.searchParams.getAll('venue')).toEqual(['icer', 'iticse'])
  expect(url.searchParams.has('month')).toBe(false)
  expect(url.searchParams.has('view')).toBe(false)
  const response = await request.get(url.href)
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('text/calendar')
  const events = new ICAL.Component(ICAL.parse(await response.text())).getAllSubcomponents('vevent')
  const expected = filterEvents(calendarEvents, url.searchParams)
    .map(event => event.id + '@c4p.maximiliananzinger.github.io')
  expect(events.map(event => event.getFirstPropertyValue('uid')).sort()).toEqual(expected.sort())
  const titles = events.map(event => event.getFirstPropertyValue('summary'))
  expect(titles).toContainEqual(expect.stringMatching(/Full paper.*ICER 2027/))
  expect(titles).toContainEqual(expect.stringMatching(/Full paper.*ITiCSE 2027/))
  expect(titles.every(title => !/Notification|Workshop|Experience reports/i.test(String(title)))).toBe(true)
  await page.getByLabel('Show dates').selectOption('attendance')
  await expect(manual).toHaveCount(0)
  await copy.click()
  expect(new URL(await manual.inputValue()).searchParams.get('dates')).toBe('attendance')
})

test.describe('prerendered calendar', () => {
  test.use({ javaScriptEnabled: false })
  test('the published calendar route includes the calendar before JavaScript runs', async ({ page }) => {
    await page.goto('calendar/')
    await expect(page.getByRole('heading', { name: 'Calendar', exact: true })).toBeVisible()
    await expect(page.getByRole('table', { name: 'Month calendar' })).toBeVisible()
  })
})
