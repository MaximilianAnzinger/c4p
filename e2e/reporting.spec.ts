import { expect, test } from '@playwright/test'

const issueForm = 'https://github.com/MaximilianAnzinger/c4p/issues/new'

test.describe('reporting links in the published HTML', () => {
  test.use({ javaScriptEnabled: false })

  test('visitors can suggest a call or report a correction for a specific track', async ({
    page,
  }) => {
    const suggest = page.getByRole('link', {
      name: 'Suggest a call',
      exact: true,
    })
    for (const route of ['./', 'search/']) {
      await page.goto(route)
      await expect(suggest).toHaveAttribute(
        'href',
        issueForm + '?template=new-call.yml',
      )
    }

    for (const [slug, conference, title] of [
      ['icer-2027-research-papers', 'ICER 2027', 'Research papers'],
      ['icer-2026-work-in-progress', 'ICER 2026', 'Work in Progress Workshop'],
    ]) {
      await page.goto(`calls/${slug}/`)
      await expect(
        page.getByRole('heading', {
          level: 1,
          name: new RegExp('^' + conference + ' ' + title + '$', 'i'),
        }),
      ).toBeVisible()
      await expect(suggest).toHaveAttribute(
        'href',
        issueForm + '?template=new-call.yml',
      )
      const correction = page.getByRole('link', {
        name: 'Report a correction',
        exact: true,
      })
      await expect(correction).toBeVisible()
      const url = new URL((await correction.getAttribute('href'))!)
      expect(url.origin + url.pathname).toBe(issueForm)
      expect(url.searchParams.get('template')).toBe('correct-call.yml')
      expect(url.searchParams.get('title')).toContain(conference)
      expect(url.searchParams.get('title')).toContain(title)
      expect(url.searchParams.get('call')).toContain(
        `https://maximiliananzinger.github.io/c4p/calls/${slug}/`,
      )
    }
  })
})

test('ICER revision dates are visible while new submissions still close in April', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2027-04-03T11:58:00Z'))
  await page.goto('calls/icer-2027-research-papers/')
  await expect(page.getByText('Open', { exact: true })).toBeVisible()
  const revision = page
    .getByRole('listitem')
    .filter({ hasText: 'Conditional revisions due' })
  await expect(revision.locator('time')).toHaveAttribute(
    'datetime',
    /^2027-06-/,
  )
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Revision decision' }),
  ).toBeVisible()
  await page.clock.setFixedTime(new Date('2027-04-03T12:00:00Z'))
  await page.reload()
  await expect(page.getByText('Closed', { exact: true })).toBeVisible()
})
