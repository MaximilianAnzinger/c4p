import { directory } from './data/directory.ts'
import { ratingSystemId } from './ratings.ts'
import { deadlineInstant, deadlineState, validDate } from './deadlines.ts'
export { displayDate, validDate } from './deadlines.ts'

export type Rating = {
  system: string
  value: string
  round: string
  url: string
}
export type Venue = {
  id: string
  acronym: string
  name: string
  ratings?: Rating[]
}
/** First and last attendance days, inclusive in the host's local calendar. */
export type EventDates = { start: string; end: string; label?: string }
export type Edition = {
  id: string
  venue: string
  year: number
  location: string
  eventDates?: EventDates | string
  format: string
  url: string
  submissionNote?: string
}
export type Milestone = {
  id?: string
  label: string
  date: string
  zone?: string
  round?: string
  previousDate?: string
  kind: 'required' | 'optional' | 'information' | 'opens'
}
export type Call = {
  id: string
  edition: string
  title: string
  workshop?: boolean
  fullResearchPaper?: boolean
  awaitingOpening?: boolean
  // Archive a rolling presentation opportunity when eligibility ends, or at the end of the edition.
  rollingPresentationThrough?: string
  attendance?: string
  eventDates?: EventDates | string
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
const dateRangeFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
export function formatEventDates(dates?: EventDates | string) {
  if (typeof dates === 'string') return dates
  if (dates?.label) return dates.label
  return dates
    ? dateRangeFormat.formatRange(new Date(dates.start), new Date(dates.end))
    : 'Dates to be announced'
}

export function milestoneId(milestone: Milestone) {
  return milestone.id ?? [milestone.round, milestone.label].filter(Boolean).join(' ')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function callStatus(call: Call, now = Date.now()) {
  return deadlineState(call, now).status
}
export function pagePaths() {
  return [
    '/',
    '/search/',
    '/calendar/',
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

function validateIds(records: { id: string }[]) {
  const ids = new Set<string>()
  for (const { id } of records) {
    if (
      typeof id !== 'string' ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ||
      ids.has(id)
    )
      throw Error('Invalid or duplicate ID: ' + id)
    ids.add(id)
  }
}

function validateEventDates({ id, eventDates }: Edition | Call) {
  if (!eventDates || typeof eventDates === 'string') return
  const { start, end } = eventDates
  if (
    ![start, end].every(
      (day) => typeof day === 'string' && day.length === 10 && validDate(day),
    ) ||
    end < start
  ) {
    throw Error('Invalid attendance dates for ' + id)
  }
}

export function validateCatalog(data = directory) {
  for (const records of [data.venues, data.editions, data.calls])
    validateIds(records)
  for (const venue of data.venues) {
    const sources = new Set<string>()
    for (const rating of venue.ratings ?? []) {
      if (
        [rating.system, rating.value, rating.round, rating.url].some(
          (field) => !field || field !== field.trim(),
        )
      )
        throw Error('Incomplete or untrimmed rating for ' + venue.id)
      const source = ratingSystemId(rating.system)
      if (sources.has(source))
        throw Error('Duplicate rating system for ' + venue.id)
      sources.add(source)
    }
  }
  for (const edition of data.editions) {
    validateEventDates(edition)
    if (!data.venues.some((venue) => venue.id === edition.venue))
      throw Error('Missing host for ' + edition.id)
  }
  for (const call of data.calls) {
    validateEventDates(call)
    validateIds(call.milestones.map(m => ({ id: milestoneId(m) })))
    if (call.workshop && call.fullResearchPaper)
      throw Error('Host full-paper designation on a workshop: ' + call.id)
    if (!data.editions.some((edition) => edition.id === call.edition))
      throw Error('Missing edition for ' + call.id)
    if (!validDate(call.checked) || call.checked.length !== 10)
      throw Error('Invalid date for ' + call.id)
    if (
      call.rollingPresentationThrough !== undefined &&
      (!validDate(call.rollingPresentationThrough) ||
        call.rollingPresentationThrough.length !== 10 ||
        call.awaitingOpening ||
        call.milestones.some(
          (m) => m.kind === 'required' || m.kind === 'opens',
        ))
    )
      throw Error('Invalid rolling presentation for ' + call.id)
    for (const milestone of call.milestones) {
      if (!validDate(milestone.date)) throw Error('Invalid date for ' + call.id)
      if (milestone.kind === 'opens') {
        const sameRound = call.milestones.filter(
          (other) => other.round === milestone.round,
        )
        if (
          sameRound.some(
            (other) =>
              other !== milestone &&
              (other.kind === 'opens' ||
                (other.kind === 'required' &&
                  deadlineInstant(other) < deadlineInstant(milestone))),
          )
        )
          throw Error('Invalid round opening for ' + call.id)
      }
      if (milestone.kind !== 'information') deadlineInstant(milestone)
      if (
        milestone.previousDate !== undefined &&
        (!validDate(milestone.previousDate) ||
          deadlineInstant({ ...milestone, date: milestone.previousDate }) >=
            deadlineInstant(milestone))
      )
        throw Error('Invalid previous deadline for ' + call.id)
    }
  }
  for (const url of [
    ...data.venues.flatMap(
      (venue) => venue.ratings?.map((rating) => rating.url) ?? [],
    ),
    ...data.editions.map((e) => e.url),
    ...data.calls.flatMap((c) => [c.cfp, c.submit, c.dateSource]),
  ]) {
    if (url !== undefined && new URL(url).protocol !== 'https:')
      throw Error('Expected HTTPS source: ' + url)
  }
}
