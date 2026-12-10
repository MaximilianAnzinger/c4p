import { expect, test } from '@playwright/test'

test('browse pilot venues and distinguish open tracks from closed calls', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
  const examples = [
    {
      venue: 'SIGCSE TS',
      track: 'Posters',
      status: 'Closed',
      cfp: 'https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-posters',
    },
    {
      venue: 'ITiCSE',
      track: 'Tips, techniques, and courseware',
      status: 'Open',
      cfp: 'https://iticse.acm.org/2027/call-for-tips-techniques-and-courseware/',
    },
    {
      venue: 'ICER',
      track: 'Research papers',
      status: 'Open',
      cfp: 'https://2027.icer.acm.org/track/icer-2027-papers',
    },
  ]

  for (const { venue, track, status, cfp } of examples) {
    await page.goto('conferences/')
    await page.getByRole('searchbox', { name: 'Find a conference' }).fill(venue)
    await page
      .getByRole('link', { name: new RegExp('^' + venue + ' ') })
      .click()
    await page
      .getByRole('link', { name: new RegExp('^' + venue + ' 2027') })
      .click()

    const trackLink = page.getByRole('link', {
      name: new RegExp('^' + track + ' '),
    })
    await expect(
      page.getByRole('listitem').filter({ has: trackLink }),
    ).toContainText(status)
    await trackLink.click()
    await expect(
      page.getByRole('heading', { name: track, exact: true }),
    ).toBeVisible()
    await expect(page.getByText(status, { exact: true })).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Official call for papers' }),
    ).toHaveAttribute('href', cfp)
  }
})

test('find the latest verified poster call while the next ICER call is pending', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
  await page.goto('conferences/icer/icer-2027/')
  await expect(page.getByText(/submission details are pending/i)).toBeVisible()
  await page.getByRole('link', { name: 'Browse ICER 2026 calls' }).click()
  await page.getByRole('link', { name: 'Posters Poster paper' }).click()
  await expect(page.getByText('Closed', { exact: true })).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Official call for papers' }),
  ).toHaveAttribute(
    'href',
    'https://2026.icer.acm.org/track/icer-2026-lightning-talks-and-posters',
  )
})
