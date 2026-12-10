export type CalendarEvent = {
  id: string
  title: string
  /** Public route relative to the site's base path. */
  url: string
  /** UTC timestamp for an instant or YYYY-MM-DD for an all-day event. */
  start: string
  /** Exclusive end day for attendance. */
  end?: string
  kind: 'required' | 'optional' | 'information' | 'opens' | 'attendance'
  sourceDate: string
  venue: string
  /** Each entry contains the interests of one contributing call. */
  matches: { topic: string[]; type: string }[]
}

export type CalendarSnapshot = {
  version: 1
  publishedAt: string
  events: CalendarEvent[]
}

/** Strip view state and give equivalent subscriptions the same URL. */
export function calendarQuery(params: URLSearchParams) {
  const query = new URLSearchParams()
  for (const key of ['venue', 'topic', 'type']) {
    const values = new Set(params.getAll(key).filter(Boolean))
    for (const value of [...values].sort()) query.append(key, value)
  }
  const dates = params.get('dates')
  if (dates === 'required' || dates === 'attendance') query.set('dates', dates)
  return query
}

export function filterEvents(
  events: readonly CalendarEvent[],
  params: URLSearchParams,
) {
  const query = calendarQuery(params)
  const venues = new Set(query.getAll('venue'))
  const topics = new Set(query.getAll('topic'))
  const types = new Set(query.getAll('type'))
  const dates = query.get('dates')

  return events.filter((event) => {
    if (venues.size && !venues.has(event.venue)) return false
    if (dates && dates !== event.kind) return false
    if (!topics.size && !types.size) return true
    return event.matches.some(
      (call) =>
        (!types.size || types.has(call.type)) &&
        (!topics.size || call.topic.some((topic) => topics.has(topic))),
    )
  })
}
