import { callPath, editionPath, formatEventDates } from './catalog.ts'
import type { Call, Directory, EventDates } from './catalog.ts'
import type { CalendarEvent } from './calendar.ts'
import { directory } from './data/directory.ts'
import { deadlineInstant, formatMilestoneDate } from './deadlines.ts'

function interests(call: Call) {
  return { topic: call.topics, type: call.type }
}

function attendance(dates: EventDates) {
  const end = new Date(dates.end)
  end.setUTCDate(end.getUTCDate() + 1)
  return {
    kind: 'attendance' as const,
    start: dates.start,
    end: end.toISOString().slice(0, 10),
    sourceDate: formatEventDates(dates),
  }
}

export function projectCalendar(data: Directory): CalendarEvent[] {
  const events: CalendarEvent[] = []
  for (const edition of data.editions) {
    const venue = data.venues.find((item) => item.id === edition.venue)!
    const name = `${venue.acronym} ${edition.year}`
    const tracks = data.calls.filter((call) => call.edition === edition.id)
    if (edition.eventDates) {
      events.push({
        ...attendance(edition.eventDates),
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
      if (call.eventDates) {
        events.push({
          ...context,
          ...attendance(call.eventDates),
          id: 'track.' + call.id,
          title: call.title + ' · ' + name,
        })
      }
      for (const milestone of call.milestones) {
        const allDay =
          milestone.date.length === 10 && milestone.kind === 'information'
        events.push({
          ...context,
          id: `milestone.${call.id}.${milestone.id}`,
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
