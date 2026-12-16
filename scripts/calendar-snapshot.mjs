import ICAL from 'ical.js'

// Include the leading space on continuation lines in the 75-octet budget.
ICAL.foldLength = 74
const site = 'https://maximiliananzinger.github.io/c4p/'
const time = (iso) => ICAL.Time.fromString(iso.replace(/\.\d+Z$/, 'Z'))

export function calendarSnapshot(events, publishedAt) {
  const stamp = time(publishedAt)
  return {
    version: 2,
    publishedAt,
    events: events.map((event) => {
      const component = new ICAL.Component('vevent')
      component.addPropertyWithValue('uid', event.id + '@c4p.maximiliananzinger.github.io')
      component.addPropertyWithValue('dtstamp', stamp)
      component.addPropertyWithValue('dtstart', time(event.start))
      if (event.end) component.addPropertyWithValue('dtend', time(event.end))
      component.addPropertyWithValue('summary', event.title)
      component.addPropertyWithValue('description', event.sourceDate)
      component.addPropertyWithValue('url', new URL(event.url.slice(1), site).href)
      component.addPropertyWithValue('transp', 'TRANSPARENT')
      return {
        venue: event.venue,
        kind: event.kind,
        matches: event.matches,
        block: ICAL.stringify(component.toJSON()),
      }
    }),
  }
}
