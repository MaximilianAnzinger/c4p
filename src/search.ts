import { calls, context } from './catalog.ts'
import type { Call } from './catalog.ts'
import { deadlineState, validDate } from './deadlines.ts'
import { keywordMatcher } from './keywords.ts'
import { placesFor, type Place } from './locations.ts'
import { matchesRatings, ratingKey } from './ratings.ts'
import { topicGroups } from './topics.ts'

export const locationKeys = ['continent', 'region', 'country', 'city'] as const

export function matchesLocation(place: Place, params: URLSearchParams) {
  return locationKeys.every(
    (key) => !params.get(key) || params.get(key) === place[key],
  )
}

export function validRange(params: URLSearchParams) {
  const from = params.get('from')
  const to = params.get('to')
  const calendarDay = (value: string | null) =>
    !value || (value.length === 10 && validDate(value))
  return calendarDay(from) && calendarDay(to) && (!from || !to || from <= to)
}

export function searchStatus(params: URLSearchParams) {
  if (params.get('open') === '1') return 'open'
  return params.get('closed') === '1' ? 'all' : 'active'
}

export type FacetCounts = Record<
  'area' | 'topic' | 'type' | 'rating' | 'status',
  Map<string, number>
>

function increment(counts: Map<string, number>, option: string) {
  counts.set(option, (counts.get(option) ?? 0) + 1)
}

export function searchWithFacets(
  params: URLSearchParams,
  now: number,
  records: readonly Call[] = calls,
) {
  const counts: FacetCounts = {
    area: new Map(),
    topic: new Map(),
    type: new Map(),
    rating: new Map(),
    status: new Map(),
  }
  if (!validRange(params)) return { results: [], counts }
  const from = params.get('from')
  const to = params.get('to')
  const query = params.get('q') ?? ''
  const matchesKeywords = keywordMatcher(query)
  const areas = new Set(params.getAll('area').filter(Boolean))
  const topics = new Set(params.getAll('topic').filter(Boolean))
  const types = new Set(params.getAll('type').filter(Boolean))
  const ratings = new Set(params.getAll('rating').filter(Boolean))
  const status = searchStatus(params)

  const hasLocation = locationKeys.some((key) => params.get(key))
  const matches = []
  for (const call of records) {
    const { edition, name, venue } = context(call)
    if (
      hasLocation &&
      !placesFor(edition).some((place) => matchesLocation(place, params))
    )
      continue
    if (
      query &&
      !matchesKeywords(
        name,
        venue.name,
        call.title,
        call.type,
        ...call.topics,
        call.summary,
      )
    )
      continue

    const state = deadlineState(call, now)
    if (from || to) {
      if (
        state.status === 'Opens later' ||
        state.milestone?.kind !== 'required'
      )
        continue
      // The form uses the organizer's calendar day, which can differ from UTC.
      const day = state.milestone.date.slice(0, 10)
      if ((from && day < from) || (to && day > to)) continue
    }

    const callAreas = topicGroups.filter((group) =>
      call.topics.some((topic) => group.topics.includes(topic)),
    )
    const topicMatch =
      (!areas.size && !topics.size) ||
      callAreas.some((group) => areas.has(group.id)) ||
      call.topics.some((topic) => topics.has(topic))
    const typeMatch = !types.size || types.has(call.type)
    const ratingMatch = matchesRatings(venue, ratings)
    const open = state.status === 'Open'
    const active = state.status !== 'Closed'
    const statusMatch = status === 'all' || (status === 'open' ? open : active)

    // Each option counts calls that satisfy every other filter in the search.
    if (typeMatch && ratingMatch && statusMatch) {
      for (const { id } of callAreas) increment(counts.area, id)
      for (const topic of new Set(call.topics)) increment(counts.topic, topic)
    }
    if (topicMatch && ratingMatch && statusMatch)
      increment(counts.type, call.type)
    if (topicMatch && typeMatch && statusMatch) {
      for (const rating of venue.ratings ?? [])
        increment(counts.rating, ratingKey(rating))
    }
    if (!topicMatch || !typeMatch || !ratingMatch) continue
    increment(counts.status, 'all')
    if (active) increment(counts.status, 'active')
    if (open) increment(counts.status, 'open')

    if (!statusMatch) continue
    const group = open ? 0 : active ? 1 : 2
    const instant = state.instant ?? Infinity
    matches.push({ call, group, order: active ? instant : -instant })
  }
  const results = matches
    .sort(
      (a, b) =>
        a.group - b.group ||
        a.order - b.order ||
        a.call.title.localeCompare(b.call.title, 'en'),
    )
    .map(({ call }) => call)
  return { results, counts }
}

export function searchCalls(
  params: URLSearchParams,
  now: number,
  records: readonly Call[] = calls,
): Call[] {
  return searchWithFacets(params, now, records).results
}
