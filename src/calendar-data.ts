import { callPath, editionPath, formatEventDates, milestoneId, validDate } from './catalog.ts'
import type { Call, Directory, EventDates } from './catalog.ts'
import type { CalendarEvent } from './calendar.ts'
import { directory } from './data/directory.ts'
import { deadlineInstant, formatMilestoneDate } from './deadlines.ts'

function interests(call: Call) {
  return { topic: call.topics, type: call.type }
}

const months = 'January February March April May June July August September October November December'.split(' ')

// Only complete, unqualified dates go into calendars. Keep other organizer wording on the detail page.
export function attendanceRange(value: string | EventDates | undefined): EventDates | undefined {
  if (typeof value !== 'string') return value
  const match = /^(?:(\d{1,2})(?: ([A-Za-z]+))?\s*[–-]\s*)?(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(value.trim())
  if (!match) return
  const [, first, firstMonth, last, lastMonth, year] = match
  const day = (date: string, month: string) =>
    [year, String(months.indexOf(month) + 1).padStart(2, '0'), date.padStart(2, '0')].join('-')
  const start = day(first ?? last, firstMonth ?? lastMonth)
  const end = day(last, lastMonth)
  if (validDate(start) && validDate(end) && start <= end) return { start, end }
}

function attendance(dates: EventDates) {
  const end = new Date(dates.end)
  end.setUTCDate(end.getUTCDate() + 1)
  return {
    kind: 'attendance' as const,
    start: dates.start,
    end: end.toISOString().slice(0, 10),
    sourceDate: formatEventDates({ start: dates.start, end: dates.end }),
  }
}

export function projectCalendar(data: Directory): CalendarEvent[] {
  const events: CalendarEvent[] = []
  for (const edition of data.editions) {
    const venue = data.venues.find((item) => item.id === edition.venue)!
    const name = `${venue.acronym} ${edition.year}`
    const tracks = data.calls.filter((call) => call.edition === edition.id)
    const hostRange = attendanceRange(edition.eventDates)
    if (hostRange) {
      events.push({
        ...attendance(hostRange),
        id: 'conference.' + edition.id,
        title: name + ' · Conference',
        url: editionPath(edition),
        venue: venue.id,
        matches: tracks.map(interests),
      })
    }

    for (const call of tracks) {
      const context = {
        venue: venue.id,
        url: callPath(call),
        matches: [interests(call)],
      }
      const trackRange = attendanceRange(call.eventDates)
      if (trackRange) {
        events.push({
          ...context,
          ...attendance(trackRange),
          id: 'track.' + call.id,
          title: call.title + ' · ' + name,
        })
      }
      for (const milestone of call.milestones) {
        const allDay =
          milestone.date.length === 10 && milestone.kind === 'information'
        events.push({
          ...context,
          id: `milestone.${call.id}.${milestoneId(milestone)}`,
          title: [milestone.label, name, call.title, milestone.round]
            .filter(Boolean)
            .join(' · '),
          start: allDay
            ? milestone.date
            : new Date(deadlineInstant(milestone))
                .toISOString()
                .replace(/\.\d{3}Z$/, 'Z'),
          kind: milestone.kind,
          sourceDate: formatMilestoneDate(milestone),
        })
      }
    }
  }
  return events.sort(
    (a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id),
  )
}

export const calendarEvents = projectCalendar(directory)
