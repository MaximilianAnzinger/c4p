import { directory } from './data/directory.ts'

export type Venue = { id: string; acronym: string; name: string }
export type Edition = {
  id: string
  venue: string
  year: number
  location: string
  eventDates: string
  format: string
  url: string
}
export type Milestone = {
  label: string
  date: string
  zone?: string
  kind: 'required' | 'optional' | 'information'
}
export type Call = {
  id: string
  edition: string
  title: string
  workshop?: boolean
  attendance?: string
  eventDates?: string
  type: string
  topics: string[]
  summary: string
  length?: string
  format?: string
  review?: string
  milestones: Milestone[]
  cfp: string
  submit?: string
  dateSource?: string
  checked: string
}
export type Directory = { venues: Venue[]; editions: Edition[]; calls: Call[] }
export const { venues, editions, calls } = directory
export const callPath = (call: Call) => '/calls/' + call.id + '/'
export const venuePath = (venue: Venue) => '/conferences/' + venue.id + '/'
export const editionPath = (edition: Edition) =>
  '/conferences/' + edition.venue + '/' + edition.id + '/'
export function callStatus(call: Call, now = Date.now()) {
  const deadlines = call.milestones.filter((m) => m.kind === 'required')
  if (!deadlines.length) return 'Deadline to be announced'
  const first = Math.min(
    ...deadlines.map((m) =>
      Date.parse(m.date.length === 10 ? m.date + 'T23:59:59-12:00' : m.date),
    ),
  )
  return now > first ? 'Closed' : 'Open'
}
export function pagePaths() {
  return [
    '/',
    '/conferences/',
    ...venues.map(venuePath),
    ...editions.map(editionPath),
    ...calls.map(callPath),
  ]
}

export function context(call: Call) {
  const edition = editions.find((item) => item.id === call.edition)!
  const venue = venues.find((item) => item.id === edition.venue)!
  return { edition, venue, name: venue.acronym + ' ' + edition.year }
}

export function validDate(value: string) {
  const shape =
    /^\d{4}-\d{2}-\d{2}(?:T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d))?$/
  const day = value.slice(0, 10)
  const date = new Date(day + 'T00:00:00Z')
  return (
    shape.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === day
  )
}

export function validateCatalog(data = directory) {
  for (const records of [data.venues, data.editions, data.calls]) {
    const ids = new Set<string>()
    for (const { id } of records) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id))
        throw Error('Invalid or duplicate ID: ' + id)
      ids.add(id)
    }
  }
  for (const edition of data.editions) {
    if (!data.venues.some((venue) => venue.id === edition.venue))
      throw Error('Missing host for ' + edition.id)
  }
  for (const call of data.calls) {
    if (!data.editions.some((edition) => edition.id === call.edition))
      throw Error('Missing edition for ' + call.id)
    if (
      !validDate(call.checked) ||
      call.checked.length !== 10 ||
      call.milestones.some((m) => !validDate(m.date))
    )
      throw Error('Invalid date for ' + call.id)
  }
  for (const url of [
    ...data.editions.map((e) => e.url),
    ...data.calls.flatMap((c) => [c.cfp, c.submit, c.dateSource]),
  ]) {
    if (url !== undefined && new URL(url).protocol !== 'https:')
      throw Error('Expected HTTPS source: ' + url)
  }
}

export function displayDate(date: string, month: 'short' | 'long' = 'short') {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date.slice(0, 10) + 'T00:00:00Z'))
}
