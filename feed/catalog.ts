import type { CalendarEvent, CalendarSnapshot } from '../src/calendar.ts'

const refreshInterval = 5 * 60_000
export const retrySeconds = 30

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isText(value: unknown): value is string {
  // Newlines in descriptions are valid iCalendar TEXT and escaped by ical.js.
  return typeof value === 'string' && value.length > 0 && !/[\u0000-\u0008\u000b-\u001f\u007f]/u.test(value)
}

function validDate(value: unknown, timed: boolean): value is string {
  if (typeof value !== 'string') return false
  const shape = timed ? /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/ : /^\d{4}-\d\d-\d\d$/
  if (!shape.test(value)) return false
  const date = new Date(value)
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value.slice(0, timed ? 19 : 10))
}

function isMatch(value: unknown) {
  return isRecord(value) && isText(value.type) &&
    Array.isArray(value.topic) && value.topic.every(isText)
}

function isEvent(value: unknown): value is CalendarEvent {
  if (!isRecord(value)) return false
  const { id, title, sourceDate, url, venue, kind, start, end, matches } = value
  if (![id, title, sourceDate, venue].every(isText)) return false
  if (typeof url !== 'string' || !/^\/(?:calls|conferences)\/(?:[a-z0-9-]+\/)+$/.test(url)) return false
  if (!Array.isArray(matches) || !matches.every(isMatch)) return false
  if (kind === 'attendance') {
    return validDate(start, false) && validDate(end, false) && start < end
  }
  if (end !== undefined) return false
  if (kind === 'information') return validDate(start, false) || validDate(start, true)
  return (kind === 'required' || kind === 'optional' || kind === 'opens') && validDate(start, true)
}

function isSnapshot(value: unknown): value is CalendarSnapshot {
  if (!isRecord(value) || value.version !== 1 || !validDate(value.publishedAt, true) ||
      !Array.isArray(value.events) || !value.events.every(isEvent)) return false
  return new Set(value.events.map((event) => event.id)).size === value.events.length
}

export function snapshotReader(url: string, fetchCatalog = fetch, now = Date.now) {
  let latest: CalendarSnapshot | undefined
  let refreshAfter = 0
  let pending: Promise<void> | undefined
  async function refresh() {
    try {
      const response = await fetchCatalog(url, { signal: AbortSignal.timeout(5_000) })
      if (!response.ok) throw Error('HTTP ' + response.status)
      const snapshot: unknown = await response.json()
      if (!isSnapshot(snapshot)) throw Error('Invalid v1 calendar snapshot')
      latest = snapshot
      refreshAfter = now() + refreshInterval
    } catch (error) {
      console.warn('Calendar catalog refresh failed:', error instanceof Error ? error.message : error)
      refreshAfter = now() + retrySeconds * 1000
    }
  }
  return async () => {
    if (now() >= refreshAfter) {
      pending ??= refresh().finally(() => { pending = undefined })
      await pending
    }
    return latest
  }
}
