import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

const asOf = new Date('2026-12-10T12:00:00Z')
const issueForm = 'https://github.com/MaximilianAnzinger/c4p/issues/new'

async function expectWorkshopHostRating(scope: Page | Locator) {
  const ratings = scope.getByRole('group', { name: 'ICER conference ratings' })
  const owner = ratings.getByRole('link', { name: 'Host conference · ICER' })
  await expect(owner).toBeVisible()
  await expect(owner).toHaveAttribute(
    'href',
    /\/conferences\/icer\/icer-2026\/#ratings$/,
  )
  const grade = ratings.getByRole('link', { name: /ICORE A \(2026\)/ })
  await expect(grade).toBeVisible()
  await expect(grade).toHaveText('ICORE A (2026)')
  await expect(grade).toHaveAttribute(
    'href',
    'https://portal.core.edu.au/conf-ranks/872/',
  )
}

async function followReport(page: Page, link: string, template: string) {
  const report = page.getByRole('link', { name: link, exact: true })
  const destination = new URL((await report.getAttribute('href'))!)
  expect(destination.origin + destination.pathname).toBe(issueForm)
  expect(destination.searchParams.get('template')).toBe(template)
  // Exercise navigation locally without making every PR depend on GitHub sign-in.
  if (!process.env.C4P_PAGES_URL)
    await page.route(destination.href, (route) =>
      route.fulfill({ contentType: 'text/html', body: 'GitHub issue form' }),
    )
  const response = page.waitForResponse(
    (response) =>
      response.request().isNavigationRequest() &&
      response.url() === destination.href,
  )
  await report.click()
  expect((await response).status()).toBeLessThan(400)
  await expect(page).toHaveURL(
    (url) =>
      url.origin === 'https://github.com' &&
      ['/login', '/MaximilianAnzinger/c4p/issues/new'].includes(url.pathname),
  )
}

test('shortlist a workshop by fit and host rating, share it and follow both reporting links', async ({
  page,
  browser,
}) => {
  await page.clock.setFixedTime(asOf)
  await page.goto('./')
  await expect(page.getByRole('button', { name: /^Upcoming/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  const rows = page.getByRole('article')
  await expect(
    page
      .getByRole('group', { name: '30 Jan 2027' })
      .locator('a[href$="/las-2027-research-papers/"]'),
  ).toBeVisible()
  const abstractDeadline = page.getByRole('group', { name: '8 Feb 2027' })
  for (const title of ['EDM 2027 Full Papers', 'EDM 2027 Short Papers'])
    await expect(
      abstractDeadline.getByRole('heading', { name: title, exact: true }),
    ).toBeVisible()
  const examples = [
    'iticse-2027-computing-education-research',
    'iticse-2027-posters',
    'icer-2027-research-papers',
  ]
  // January abstract registration, March poster and April abstract registration.
  await expect(
    rows.filter({
      has: page.locator('a[href$="/icer-2027-research-papers/"]'),
    }),
  ).toBeVisible()
  const trackLinks = await rows
    .getByRole('heading')
    .getByRole('link')
    .evaluateAll((links) =>
      links.map((link) =>
        (link as HTMLAnchorElement).pathname.split('/').at(-2),
      ),
    )
  expect(trackLinks.filter((id) => examples.includes(id!))).toEqual(examples)

  await page.getByRole('link', { name: 'Search calls' }).click()
  await page.getByRole('searchbox').fill('ICER')
  await page
    .locator('summary')
    .filter({ hasText: 'Contribution types' })
    .click()
  await page.getByRole('checkbox', { name: 'Workshop paper' }).check()
  await page.getByLabel('ICORE · A', { exact: true }).check()
  await page.getByLabel('Include closed calls').check()
  const table = page.getByRole('table', { name: 'Compare submission calls' })
  await expect(table.getByRole('columnheader')).toHaveText([
    'Conference and call',
    'Venue ratings',
    'Deadline',
  ])
  const workshopTitle = 'ICER 2026 Work in Progress Workshop'
  const row = table.getByRole('row').filter({
    has: page.getByRole('heading', { name: workshopTitle, exact: true }),
  })
  const workshop = row.getByRole('link', { name: workshopTitle, exact: true })
  await expect(workshop).toBeVisible()
  await expectWorkshopHostRating(row)
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], {
    origin: new URL(page.url()).origin,
  })
  await page.getByRole('button', { name: 'Copy search link' }).click()
  await expect(page.getByRole('button', { name: 'Link copied' })).toBeVisible()
  const shared = await page.evaluate(() => navigator.clipboard.readText())
  expect(shared).toBe(page.url())
  const direct = new URL((await workshop.getAttribute('href'))!, shared).href
  await workshop.click()
  await page.getByRole('link', { name: 'Search results' }).click()
  await expect(page).toHaveURL(shared)
  await expect(workshop).toBeVisible()

  const colleague = await browser.newPage()
  await colleague.clock.setFixedTime(asOf)
  await colleague.goto(direct)
  await expect(
    colleague.getByRole('heading', {
      level: 1,
      name: workshopTitle,
      exact: true,
    }),
  ).toBeVisible()
  await expect(
    colleague.getByRole('link', {
      name: 'Hosted by ACM Conference on International Computing Education Research',
      exact: true,
    }),
  ).toHaveAttribute('href', /\/conferences\/icer\/icer-2026\/$/)
  await expectWorkshopHostRating(colleague)
  await followReport(colleague, 'Report a correction', 'correct-call.yml')
  await colleague.goto(shared)
  await expect(colleague.getByRole('searchbox')).toHaveValue('ICER')
  await expect(colleague.getByLabel('ICORE · A', { exact: true })).toBeChecked()
  await expect(colleague.getByLabel('Include closed calls')).toBeChecked()
  await expect(colleague.getByLabel('Workshop paper')).toBeChecked()
  await expect(
    colleague.getByRole('link', { name: workshopTitle, exact: true }),
  ).toBeVisible()
  await followReport(colleague, 'Suggest a call', 'new-call.yml')
  await colleague.close()
})

test('all eight release venues link to an edition with an official source', async ({
  page,
}) => {
  for (const venue of [
    'SIGCSE TS',
    'ITiCSE',
    'ICER',
    'AIED',
    'EDM',
    'ICSE',
    'FSE',
    'ASE',
  ]) {
    await page.goto('conferences/')
    await page
      .getByRole('link', {
        name: new RegExp('^Latest edition · 20[0-9]{2} for ' + venue + '$'),
      })
      .click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      new RegExp('^' + venue + ' 20'),
    )
    await expect(
      page.getByRole('link', { name: 'Conference website' }),
    ).toHaveAttribute('href', /^https:\/\//)
  }
})

test('the EDM journal track advances to its January round after the December AoE cutoff', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-12-16T11:58:00Z'))
  await page.goto('search/?q=EDM+JEDM')
  const title = 'EDM 2027 JEDM Conference Journal Track'
  const row = page.getByRole('row').filter({
    has: page.getByRole('heading', { name: title, exact: true }),
  })
  await expect(row).toContainText('15 Dec 2026')
  await expect(
    row.getByRole('link', { name: 'Host conference · EDM' }),
  ).toBeVisible()
  await expect(row.getByRole('link', { name: /ICORE B \(2026\)/ })).toHaveText(
    'ICORE B (2026)',
  )
  await page.clock.setFixedTime(new Date('2026-12-16T12:00:00Z'))
  await page.reload()
  await expect(row).toContainText('15 Jan 2027')
  await row.getByRole('link', { name: title }).click()
  await expect(
    page.getByRole('heading', { name: 'November', exact: true }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'January', exact: true }),
  ).toBeVisible()
})

test('rolling presentations are discoverable without a fixed deadline and archive with the edition', async ({
  page,
}) => {
  await page.clock.setFixedTime(asOf)
  await page.goto('search/?q=CSCW')
  const opportunity = page.getByRole('link', {
    name: 'CSCW 2027 Journal Papers for Presentation',
  })
  const row = page.getByRole('row').filter({ has: opportunity })
  await expect(row).toContainText('Rolling submissions')
  await page.getByLabel('Through', { exact: true }).fill('2027-10-20')
  await expect(opportunity).toHaveCount(0)
  await page.getByLabel('Through', { exact: true }).fill('')
  await opportunity.click()
  await expect(
    page.getByText('Rolling submissions.', { exact: false }),
  ).toBeVisible()
  await page.clock.setFixedTime(new Date('2027-10-22T00:00:00Z'))
  await page.reload()
  await expect(
    page.getByText('The presentation opportunity for this edition has ended.'),
  ).toBeVisible()
})
