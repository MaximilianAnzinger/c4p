import { expect, test } from '@playwright/test'

test('tapping a mobile comparison row opens the call while its host link opens the ratings', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 750 })
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
  await page.goto('search/?q=EQualS')
  const row = page
    .getByRole('row')
    .filter({ has: page.getByRole('heading', { name: /^FSE 2027 EQualS/ }) })
  // Click through the deadline cell to the title link stretched across the row.
  await row.getByRole('cell').last().click({ force: true })
  await expect(page).toHaveURL(/\/calls\/fse-2027-equals\/$/)
  await page.getByRole('link', { name: 'Search results' }).click()
  await row.getByRole('link', { name: 'Host conference · FSE' }).click()
  await expect(page).toHaveURL(/\/conferences\/fse\/fse-2027\/#ratings$/)
})

test('a rapidly typed search survives filter changes, reload, and sharing', async ({
  page,
  browser,
}) => {
  const now = new Date('2026-12-10T12:00:00Z')
  const query = 'computing education'
  await page.clock.setFixedTime(now)
  await page.goto('search/')
  const keyword = page.getByRole('searchbox', { name: 'Search by keyword' })
  const closed = page.getByRole('checkbox', { name: 'Include closed calls' })

  // Real keystrokes exercise the controlled field while the router updates.
  await keyword.pressSequentially(query)
  await expect(keyword).toHaveValue(query)
  await expect(page).toHaveURL((url) => url.searchParams.get('q') === query)
  await expect(page.getByText('Closed', { exact: true })).toHaveCount(0)
  await closed.check()
  await expect(page).toHaveURL(
    (url) =>
      url.searchParams.get('q') === query &&
      url.searchParams.get('closed') === '1',
  )
  await expect(page.getByText('Closed', { exact: true }).first()).toBeVisible()

  const shared = page.url()
  const matching = page.getByRole('heading', { name: /matching calls?/ })
  await expect(matching).toContainText(/[1-9]\d* matching calls?/)
  const count = await matching.innerText()
  await page.reload()
  await expect(keyword).toHaveValue(query)
  await expect(closed).toBeChecked()
  await expect(matching).toHaveText(count)

  const reader = await browser.newPage()
  await reader.clock.setFixedTime(now)
  await reader.goto(shared)
  await expect(reader.getByRole('searchbox')).toHaveValue(query)
  await expect(
    reader.getByRole('checkbox', { name: 'Include closed calls' }),
  ).toBeChecked()
  await expect(
    reader.getByRole('heading', { name: /matching calls?/ }),
  ).toHaveText(count)
  await reader.close()
})
