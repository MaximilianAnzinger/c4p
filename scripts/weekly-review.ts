import { execFileSync } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'
import { calls, editions, venues, editionPath } from '../src/catalog.ts'
import {
  bot,
  unreported,
  type Message,
  linkStatus,
  findReport,
  links,
  reminder,
  site,
  sources,
  type Issue,
} from './maintenance.ts'

const gh = (...args: string[]) =>
  execFileSync('gh', args, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  }).trim()
const issues: Issue[] = JSON.parse(
  gh(
    'issue',
    'list',
    '--limit',
    '1000',
    '--json',
    'number,title,body,author,labels',
  ),
)
const title = 'Weekly catalog maintenance'
const digest = issues.find((i) => bot(i) && i.title === title)
const previous = digest?.body ?? ''
const now = Date.now()
const lines = [
  'Last run: ' + new Date(now).toISOString().slice(0, 10),
  '',
  '## Freshness',
]
const failures = new Map<string, number>()
const statuses = new Map<string, string | number>()
const queue = [...links]
async function checkLinks() {
  while (queue.length) {
    const url = queue.shift()!
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(10000) })
      await response.body?.cancel()
      if (!response.ok) failures.set(url, response.status)
    } catch {
      failures.set(url, 0)
    }
    await delay(250)
  }
}
await Promise.all(Array.from({ length: 5 }, checkLinks))
for (const [url, status] of failures)
  statuses.set(url, linkStatus(previous, url, status))
for (const edition of editions) {
  const name =
    venues.find((v) => v.id === edition.venue)!.acronym + ' ' + edition.year
  const link = '[' + name + '](' + site + editionPath(edition) + ')'
  const reasons = new Set(
    calls
      .filter((c) => c.edition === edition.id)
      .map((c) => reminder(c, now))
      .filter(Boolean),
  )
  if (
    edition.year < new Date(now).getUTCFullYear() &&
    !editions.some((e) => e.venue === edition.venue && e.year > edition.year)
  )
    reasons.add('Look for next edition')
  if (reasons.size) lines.push('- ' + link + ' — ' + [...reasons].join(', '))
  const pending = [...new Set(sources(edition))].filter(
    (url) => statuses.get(url) === 'Repeated',
  )
  if (!pending.length) continue
  const report = findReport(issues, edition)
  const comments: Message[] = report
    ? JSON.parse(
        gh(
          'issue',
          'view',
          String(report.number),
          '--json',
          'comments',
          '--jq',
          '.comments',
        ),
      )
    : []
  const fresh = unreported(pending, report ? [report, ...comments] : [])
  if (!fresh.length) continue
  const message =
    'Please check ' +
    link +
    '. These links returned 404 or 410 on two weekly checks. If you know the new official URL, please share it here.\n\n' +
    fresh.map((url) => '- <' + url + '>').join('\n')
  if (report) gh('issue', 'comment', String(report.number), '--body', message)
  else
    gh(
      'issue',
      'create',
      '--label',
      'cfp-data',
      '--title',
      'Check links for ' + name,
      '--body',
      message,
    )
}
lines.push(
  '',
  '## Link checks',
  'Only repeated 404 or 410 responses on edition and call links trigger a report. Other errors and ranking sources need manual review.',
)
for (const [url, status] of [...statuses].sort()) {
  const label =
    status === 'Repeated'
      ? editions.some((e) => sources(e).includes(url))
        ? 'Reported'
        : 'Missing'
      : status
  lines.push('- ' + label + ': <' + url + '>')
}
const body = lines.join('\n')
if (digest) gh('issue', 'edit', String(digest.number), '--body', body)
else gh('issue', 'create', '--title', title, '--body', body)
