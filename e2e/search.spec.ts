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
  const closed = page.getByRole('radio', { name: 'Include closed calls' })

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
    reader.getByRole('radio', { name: 'Include closed calls' }),
  ).toBeChecked()
  await expect(
    reader.getByRole('heading', { name: /matching calls?/ }),
  ).toHaveText(count)
  await reader.close()
})

test('filter counts follow the keyword, status and other selected options', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
  await page.goto('search/?closed=1&topic=Accessibility')
  const all = page.getByRole('radio', { name: 'Include closed calls' })
  const open = page.getByRole('radio', { name: 'Open now', exact: true })
  const upcoming = page.getByRole('radio', { name: 'All except closed' })
  const matching = page.getByRole('heading', { name: /matching calls?/ })
  await expect(all).toBeChecked()
  await page.getByRole('searchbox').pressSequentially('hCi ASSETS')
  await expect(matching).toHaveText('2 matching calls')
  await expect(upcoming).toHaveAccessibleDescription('1 matching call')
  await expect(open).toHaveAccessibleDescription('0 matching calls')
  await expect(
    page.getByLabel('ICORE · A', { exact: true }),
  ).toHaveAccessibleDescription('2 matching calls')

  await page
    .locator('summary')
    .filter({ hasText: 'Contribution types' })
    .click()
  const research = page.getByRole('checkbox', {
    name: 'Research paper',
    exact: true,
  })
  const tool = page.getByRole('checkbox', { name: 'Tool paper', exact: true })
  await expect(research).toHaveAccessibleDescription('2 matching calls')
  await expect(tool).toHaveAccessibleDescription('0 matching calls')
  await research.check()
  await upcoming.check()
  await expect(research).toHaveAccessibleDescription('1 matching call')
  await expect(matching).toHaveText('1 matching call')
  await open.check()
  await expect(research).toHaveAccessibleDescription('0 matching calls')
  await expect(matching).toHaveText('0 matching calls')
  await expect(all).toHaveAccessibleDescription('2 matching calls')

  await page.reload()
  await expect(open).toBeChecked()
  await expect(matching).toHaveText('0 matching calls')
  const saved = new URL(page.url()).searchParams
  expect(saved.get('open')).toBe('1')
  expect(saved.has('closed')).toBe(false)
  expect(saved.get('q')).toBe('hCi ASSETS')
  expect(saved.get('topic')).toBe('Accessibility')
  expect(saved.get('type')).toBe('Research paper')
  await page.getByRole('button', { name: 'Clear all' }).click()
  await expect(upcoming).toBeChecked()
  await expect(page).toHaveURL((url) => !url.search)
})

test('a topic area reflects its children and clears them in one click', async ({
  page,
}) => {
  const params = new URLSearchParams({
    q: 'industry',
    topic: 'Software testing',
  })
  for (const topic of ['Industry', 'Industry practice', 'Technology transfer'])
    params.append('topic', topic)
  await page.goto('search/?' + params)
  await page.locator('summary').filter({ hasText: 'Research topics' }).click()
  const area = page.getByRole('checkbox', {
    name: 'Industry and technology transfer',
    exact: true,
  })
  await expect(area).toBeChecked()
  await area.uncheck()
  await expect(area).not.toBeChecked()
  await expect(page).toHaveURL(
    (url) =>
      url.searchParams.get('q') === 'industry' &&
      url.searchParams.getAll('topic').join() === 'Software testing',
  )
  await page
    .getByRole('checkbox', { name: 'Industry practice', exact: true })
    .check()
  await expect(area).toBeChecked({ indeterminate: true })
  await area.check()
  await expect(page).toHaveURL(
    (url) =>
      url.searchParams.has('area', 'industry') &&
      !url.searchParams.has('topic', 'Industry practice'),
  )
  await area.uncheck()
  await expect(area).not.toBeChecked()
})

test('combine a broad area and a specific topic with multiple contribution types', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 750 })
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
  await page.goto('search/?closed=1')
  await page
    .locator('summary')
    .filter({ hasText: 'Contribution types' })
    .click()
  await page.getByRole('checkbox', { name: 'Tool paper', exact: true }).check()
  const experience = page.getByRole('link', {
    name: 'ITiCSE 2027 Experience Reports and Tools',
  })
  const educationTool = page.getByRole('link', {
    name: 'Koli Calling 2026 System and Tool Papers',
  })
  const reliabilityTool = page.getByRole('link', {
    name: 'ISSRE 2027 Tool and Artifact Papers (TAR)',
  })
  await expect(experience).toHaveCount(0)
  await page.getByLabel('Experience report', { exact: true }).check()
  await expect(experience).toBeVisible()

  await page.locator('summary').filter({ hasText: 'Research topics' }).click()
  await page.getByLabel('Education and learning', { exact: true }).check()
  await expect(educationTool).toBeVisible()
  await expect(reliabilityTool).toHaveCount(0)
  await page
    .getByRole('button', { name: 'Browse Education and learning topics' })
    .click()
  const classroom = page.getByLabel('Classroom practice', { exact: true })
  await expect(classroom).toBeChecked()
  await expect(classroom).toBeDisabled()
  await page
    .getByRole('button', { name: 'Browse Education and learning topics' })
    .click()
  await page
    .getByRole('button', {
      name: 'Browse Software engineering and programming topics',
    })
    .click()
  const reliability = page.getByLabel('Software reliability', { exact: true })
  await expect(reliability).toHaveAccessibleDescription(
    /^[1-9]\d* matching calls?$/,
  )
  await reliability.check()
  await expect(reliabilityTool).toBeVisible()
  await expect(educationTool).toBeVisible()
  await expect(experience).toBeVisible()

  const shared = new URL(page.url())
  expect(shared.searchParams.getAll('type').sort()).toEqual([
    'Experience report',
    'Tool paper',
  ])
  expect(shared.searchParams.get('area')).toBe('education')
  expect(shared.searchParams.get('topic')).toBe('Software reliability')
  await page.reload()
  await expect(reliabilityTool).toBeVisible()
  await expect(experience).toBeVisible()
  await page.getByRole('button', { name: 'Clear all' }).click()
  await expect(page).toHaveURL((url) => !url.search)
  await expect(educationTool).toHaveCount(0)
})
