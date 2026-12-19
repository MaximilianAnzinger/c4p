import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
})

test('geography follows the search across views, reloads and call navigation', async ({
  page,
}) => {
  await page.goto('search/?q=ICSE')
  const list = page.getByRole('button', { name: 'List', exact: true })
  const map = page.getByRole('button', { name: 'Map', exact: true })
  const dublin = page.getByRole('link', { name: /^ICSE 2027 SWEBOK/ })
  const hawaii = page.getByRole('link', { name: /^ICSE 2028 Research/ })
  await expect(list).toHaveAttribute('aria-pressed', 'true')
  await expect(hawaii).toBeVisible()
  await page.getByRole('combobox', { name: 'Continent' }).selectOption('Europe')
  await page
    .getByRole('combobox', { name: 'Region' })
    .selectOption('Northern Europe')
  await page.getByRole('combobox', { name: 'Country' }).selectOption('Ireland')
  await expect(hawaii).toHaveCount(0)
  await map.click()
  await page.getByRole('button', { name: /Dublin/ }).click()
  await expect(page).toHaveURL(
    (url) =>
      url.searchParams.get('view') === 'map' &&
      url.searchParams.get('q') === 'ICSE' &&
      url.searchParams.get('city') === 'Dublin',
  )
  const saved = page.url()
  await page.reload()
  await expect(page.getByRole('combobox', { name: 'City' })).toHaveValue(
    'Dublin',
  )
  await dublin.click()
  await expect(
    page.getByRole('heading', { name: 'Host location' }),
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Explore calls in Ireland' }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Search results' }).click()
  await expect(page).toHaveURL(saved)
  await expect(map).toHaveAttribute('aria-pressed', 'true')
  await list.click()
  await expect(dublin).toBeVisible()
  await expect(hawaii).toHaveCount(0)
  await page.getByRole('button', { name: 'Clear all' }).click()
  await expect(hawaii).toBeVisible()
})

test('a mobile visitor can explore either host of a multi-country edition', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 750 })
  await page.goto('conferences/ijcai/ijcai-2027/')
  await expect(page.getByRole('link', { name: /China/ })).toBeVisible()
  await page.getByRole('link', { name: /Japan/ }).click()
  await expect(page.getByRole('combobox', { name: 'Country' })).toHaveValue(
    'Japan',
  )
  await expect(page.getByRole('link', { name: /^IJCAI 2027/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Kyoto/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Hengqin/ })).toHaveCount(0)
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320)
})

test('a clustered marker exposes individual cities within reach', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1250, height: 768 })
  await page.goto('search/?view=map')
  const map = page.getByRole('region', { name: 'Conference map' })
  await map.getByRole('button', { name: /Dublin/ }).press('Enter')
  const first = map.locator('.map-choices button').first()
  await expect(first).toBeFocused()
  await expect(first).toBeInViewport()
  const city = await first.innerText()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('combobox', { name: 'City' })).toHaveValue(city)
  await expect(map.getByRole('button')).toHaveCount(1)
  await page.getByRole('button', { name: 'Clear all' }).click()
  await expect(page).toHaveURL((url) => url.search === '?view=map')
})

test('selecting a highlighted country filters the map and list together', async ({
  page,
}) => {
  await page.goto('search/?view=map')
  const map = page.getByRole('region', { name: 'Conference map' })
  const results = page.getByRole('table', { name: 'Compare submission calls' })
  await expect(results.getByText('Dublin, Ireland').first()).toBeVisible()
  await map
    .locator('path.host-country')
    .filter({ hasText: /^Australia$/ })
    .click()
  await expect(page).toHaveURL(
    (url) => url.searchParams.get('country') === 'Australia',
  )
  await expect(page.getByRole('combobox', { name: 'Country' })).toHaveValue(
    'Australia',
  )
  await expect(results.getByText('Dublin, Ireland')).toHaveCount(0)
  await expect(results.getByText('Adelaide, Australia').first()).toBeVisible()
  await expect(map.locator('.host-country')).toHaveCount(1)
})
