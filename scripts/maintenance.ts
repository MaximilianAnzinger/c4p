import {
  calls,
  editions,
  venues,
  callPath,
  editionPath,
  type Call,
  type Edition,
} from '../src/catalog.ts'
import { deadlineState } from '../src/deadlines.ts'

export const site = 'https://maximiliananzinger.github.io/c4p'
export type Issue = {
  number: number
  title: string
  body: string
  labels: { name: string }[]
  author: { login: string }
}

export function reminder(call: Call, now: number) {
  const { status, instant, milestone } = deadlineState(call, now, 'cutoff')
  if (status === 'Closed') return
  const day = 86400000
  const age = (now - Date.parse(call.checked)) / day
  if (call.awaitingOpening) return 'Check portal opening'
  if (
    milestone?.kind === 'required' &&
    instant &&
    instant - now <= 14 * day &&
    age >= 30
  )
    return 'Check for extension'
  if (age >= 90) return 'Reverify'
}

export function sources(edition: Edition) {
  const tracks = calls.filter((c) => c.edition === edition.id)
  return [
    edition.url,
    ...tracks.flatMap((c) => [c.cfp, c.dateSource, c.submit]),
  ].filter((url): url is string => !!url)
}

export const links = new Set([
  ...editions.flatMap(sources),
  ...venues.flatMap((v) => v.ratings?.map((r) => r.url) ?? []),
])

export function findReport(open: Issue[], edition: Edition) {
  const issues = open.filter((i) =>
    i.labels.some((label) => label.name === 'cfp-data'),
  )
  const venue = venues.find((v) => v.id === edition.venue)!
  const references = [
    site + editionPath(edition),
    ...calls
      .filter((c) => c.edition === edition.id)
      .map((c) => site + callPath(c)),
  ]
  return (
    issues.find(
      (issue) =>
        references.some((ref) => issue.body.includes(ref)) ||
        issue.title.startsWith(
          'Correction · ' + venue.acronym + ' ' + edition.year + ' · ',
        ),
    ) ??
    issues.find((issue) =>
      sources(edition).some(
        (url) =>
          issue.body.split(/\s+/).includes(url) &&
          !editions.some(
            (other) => other.id !== edition.id && sources(other).includes(url),
          ),
      ),
    )
  )
}

export function linkStatus(previous: string, url: string, status: number) {
  if (previous.split('\n').includes('- Reported: <' + url + '>'))
    return 'Reported'
  if (![404, 410].includes(status)) return status || 'Unreachable'
  return previous.split('\n').includes('- Missing: <' + url + '>')
    ? 'Repeated'
    : 'Missing'
}

export type Message = Pick<Issue, 'author' | 'body'>
export function bot(message: Message) {
  return [
    'app/github-actions',
    'github-actions[bot]',
    'github-actions',
  ].includes(message.author.login)
}

export function unreported(missing: string[], messages: Message[]) {
  return missing.filter(
    (url) => !messages.some((m) => bot(m) && m.body.includes('<' + url + '>')),
  )
}
