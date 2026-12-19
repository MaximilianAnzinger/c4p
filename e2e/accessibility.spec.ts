import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const path of [
  './',
  'search/?q=EDM',
  'conferences/',
  'conferences/icer/',
  'conferences/icer/icer-2027/',
  'calls/icer-2027-research-papers/',
  'search/?view=map',
  'search/?q=ICSE',
]) {
  test('accessibility of ' + path, async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-10T12:00:00Z'))
    if (path === './') await page.setViewportSize({ width: 375, height: 812 })
    expect((await page.goto(path))?.ok()).toBe(true)
    if (path.includes('ICSE')) {
      await page.setViewportSize({ width: 375, height: 812 })
      await page
        .locator('summary')
        .filter({ hasText: 'Research topics' })
        .click()
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(
      violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes[0].html,
        v.nodes[0].failureSummary,
      ]),
    ).toEqual([])
  })
}
