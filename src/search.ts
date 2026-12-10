import { calls, context } from './catalog.ts'
import type { Call } from './catalog.ts'
import { deadlineState, validDate } from './deadlines.ts'
import { matchesRatings } from './ratings.ts'

export function validRange(params: URLSearchParams) {
  const from = params.get('from')
  const to = params.get('to')
  const calendarDay = (value: string | null) =>
    !value || (value.length === 10 && validDate(value))
  return calendarDay(from) && calendarDay(to) && (!from || !to || from <= to)
}

function words(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}+#]+/gu, ' ')
    .trim()
}

export function searchCalls(
  params: URLSearchParams,
  now: number,
  records: readonly Call[] = calls,
): Call[] {
  if (!validRange(params)) return []
  const from = params.get('from')
  const to = params.get('to')
  const tokens = words(params.get('q') ?? '')
    .split(' ')
    .filter(Boolean)
  const topic = params.get('topic')
  const type = params.get('type')
  const includeClosed = params.get('closed') === '1'
  const ratings = new Set(params.getAll('rating').filter(Boolean))

  const matches = []
  for (const call of records) {
    if (topic && !call.topics.includes(topic)) continue
    if (type && call.type !== type) continue
    const { name, venue } = context(call)
    if (!matchesRatings(venue, ratings)) continue
    if (tokens.length) {
      const terms = words(
        [
          name,
          venue.name,
          call.title,
          call.type,
          ...call.topics,
          call.summary,
        ].join(' '),
      ).split(' ')
      if (
        !tokens.every((token) => terms.some((term) => term.startsWith(token)))
      )
        continue
    }

    const state = deadlineState(call, now)
    if (!includeClosed && state.status === 'Closed') continue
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

    const group =
      state.status === 'Open' ? 0 : state.status === 'Closed' ? 2 : 1
    const instant = state.instant ?? Infinity
    matches.push({
      call,
      group,
      order: state.status === 'Closed' ? -instant : instant,
    })
  }
  return matches
    .sort(
      (a, b) =>
        a.group - b.group ||
        a.order - b.order ||
        a.call.title.localeCompare(b.call.title, 'en'),
    )
    .map(({ call }) => call)
}
