import ICAL from 'ical.js'
import { calendarQuery, filterEvents, type CalendarSnapshot } from '../src/calendar.ts'

export const pagesUrl = 'https://maximiliananzinger.github.io/c4p/'

// ical.js 2.2 counts the continuation's leading space separately.
ICAL.foldLength = 74

function calendarTime(iso: string) {
  // iCalendar date-times have second precision.
  return ICAL.Time.fromString(iso.replace(/\.\d+Z$/, 'Z'), undefined)
}

function calendarName(params: URLSearchParams) {
  const filters = calendarQuery(params)
  const labels = [...filters].map(([key, value]) => {
    if (key === 'dates') return value === 'required' ? 'Required deadlines' : 'Attendance'
    return value.replace(/[\u0000-\u001f\u007f]/g, ' ')
  })
  return ['C4P', ...labels].join(' · ')
}

export function serializeCalendar(snapshot: CalendarSnapshot, params: URLSearchParams) {
  const calendar = new ICAL.Component('vcalendar')
  calendar.addPropertyWithValue('version', '2.0')
  calendar.addPropertyWithValue('prodid', '-//C4P//Conference calendar//EN')
  const name = calendarName(params)
  for (const key of ['name', 'x-wr-calname']) {
    const property = new ICAL.Property(key)
    property.resetType('text')
    property.setValue(name)
    calendar.addProperty(property)
  }
  const stamp = calendarTime(snapshot.publishedAt)
  const events = filterEvents(snapshot.events, params)
  for (const event of events) {
    const entry = new ICAL.Component('vevent')
    entry.addPropertyWithValue('uid', event.id + '@c4p.maximiliananzinger.github.io')
    entry.addPropertyWithValue('dtstamp', stamp)
    entry.addPropertyWithValue('dtstart', calendarTime(event.start))
    if (event.end) entry.addPropertyWithValue('dtend', calendarTime(event.end))
    entry.addPropertyWithValue('summary', event.title)
    entry.addPropertyWithValue('description', event.sourceDate)
    entry.addPropertyWithValue('url', new URL(event.url.slice(1), pagesUrl).href)
    entry.addPropertyWithValue('transp', 'TRANSPARENT')
    calendar.addSubcomponent(entry)
  }
  if (!events.length) {
    // RFC 5545 requires one component even for a feed with no VEVENTs.
    const timezone = new ICAL.Component('vtimezone')
    timezone.addPropertyWithValue('tzid', 'UTC')
    const standard = new ICAL.Component('standard')
    standard.addPropertyWithValue('dtstart', calendarTime('1970-01-01T00:00:00'))
    standard.addPropertyWithValue('tzoffsetfrom', ICAL.UtcOffset.fromString('+00:00'))
    standard.addPropertyWithValue('tzoffsetto', ICAL.UtcOffset.fromString('+00:00'))
    timezone.addSubcomponent(standard)
    calendar.addSubcomponent(timezone)
  }
  return ICAL.stringify(calendar.toJSON())
}
