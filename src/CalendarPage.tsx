import { useRef, useState, useSyncExternalStore } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CalendarPlus, Check, ChevronLeft, ChevronRight, Link2, SlidersHorizontal, X } from 'lucide-react'
import { calendarEvents } from './calendar-data'
import { calendarQuery, filterEvents, type CalendarEvent } from './calendar'
import { calls, venues } from './catalog'
import { useNow } from './Clock'
import './calendar.css'

const monthLabel = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const dayLabel = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeZone: 'UTC' })
const timeLabel = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
})
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const facetOptions = [
  { key: 'venue', label: 'Conference series', options: venues.map(v => [v.id, v.acronym]) },
  { key: 'topic', label: 'Research topics', options: options(calls.flatMap(c => c.topics)) },
  { key: 'type', label: 'Contribution types', options: options(calls.map(c => c.type)) },
]
function options(values: string[]) {
  return [...new Set(values)].sort().map(value => [value, value])
}

function localDay(date: Date) {
  const year = String(date.getFullYear()).padStart(4, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [year, month, day].join('-')
}
// Do calendar arithmetic on civil dates, independent of DST or the visitor's time zone.
function civil(day: string) {
  return new Date(day + 'T00:00:00Z')
}
function addDays(day: string, count: number) {
  const date = civil(day)
  date.setUTCDate(date.getUTCDate() + count)
  return date.toISOString().slice(0, 10)
}
function addMonths(month: string, count: number) {
  const date = civil(month + '-01')
  date.setUTCMonth(date.getUTCMonth() + count)
  return date.toISOString().slice(0, 7)
}

const narrowQuery = '(max-width: 720px)'
function watchSize(change: () => void) {
  const query = window.matchMedia(narrowQuery)
  query.addEventListener('change', change)
  return () => query.removeEventListener('change', change)
}
function smallScreen() {
  return window.matchMedia(narrowQuery).matches
}

function feedLink(params: URLSearchParams) {
  const value = import.meta.env.VITE_CALENDAR_FEED_URL
  if (!value) return
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return
  }
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) return
  if (url.username || url.password) return
  url.search = calendarQuery(params).toString()
  url.hash = ''
  return url.href
}

function Subscribe({ url }: { url?: string }) {
  const [result, setResult] = useState<'idle' | 'copied' | 'manual'>('idle')
  async function copy(link: string) {
    try {
      await navigator.clipboard.writeText(link)
      setResult('copied')
    } catch {
      setResult('manual')
    }
  }
  if (!url) return <p className="calendar-unavailable">Subscriptions are currently unavailable.</p>
  return (
    <div className="calendar-subscribe">
      <div className="calendar-actions">
        <a className="button primary" href={url.replace(/^https?:/, 'webcal:')}>
          <CalendarPlus size={16} aria-hidden="true" /> Open in calendar app
        </a>
        <button className="button secondary" onClick={() => copy(url)}>
          {result === 'copied' ? <Check size={16} /> : <Link2 size={16} />}
          <span aria-live="polite">{result === 'copied' ? 'Link copied' : 'Copy subscription link'}</span>
        </button>
      </div>
      {result === 'manual' && (
        <label className="field calendar-manual">Subscription link
          <input readOnly value={url} autoFocus onFocus={e => e.currentTarget.select()} />
        </label>
      )}
      <details className="calendar-help">
        <summary>How subscriptions work</summary>
        <p>Open the feed in your calendar app, or paste its link into your app’s calendar subscription settings.
          Your app periodically refreshes matching dates across all months. To change your filters, replace your subscription with the new link.</p>
      </details>
    </div>
  )
}

type DatedEvent = { event: CalendarEvent; first: string; last: string }

function place(event: CalendarEvent): DatedEvent {
  const first = event.start.length === 10 ? event.start : localDay(new Date(event.start))
  return { event, first, last: event.end ? addDays(event.end, -1) : first }
}

function EventList({ list }: { list: DatedEvent[] }) {
  return (
    <ul className="calendar-events">
      {list.map(({ event }) => (
        <li key={event.id} data-kind={event.kind}>
          <div>
            <Link to={event.url}>{event.title}</Link>
            {event.start.length === 10
              ? <p>{event.sourceDate} · All day</p>
              : <p><time dateTime={event.start}>{timeLabel.format(new Date(event.start))} local</time>
                {' · '}Organizer date: {event.sourceDate}</p>}
          </div>
          <ChevronRight size={15} aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

type CalendarDay = { date: string; events: DatedEvent[] }

function MonthGrid({ days, today }: { days: CalendarDay[]; today: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<CalendarDay | null>(null)
  const firstColumn = (civil(days[0].date).getUTCDay() + 6) % 7
  const blanks = (count: number, position: string) => Array.from({ length: count }, (_, i) =>
    <td className="calendar-blank" key={position + i} />)
  const cells = [
    ...blanks(firstColumn, 'before'),
    ...days.map(day => {
      const current = day.date === today
      const number = <time dateTime={day.date} aria-current={current ? 'date' : undefined}>
        {Number(day.date.slice(-2))}
      </time>
      const count = day.events.length
      return (
        <td key={day.date} className={current ? 'calendar-today' : undefined}>
          {count > 0 ? (
            <button type="button" className="calendar-day"
              aria-label={dayLabel.format(civil(day.date)) + ', ' + count + (count === 1 ? ' event' : ' events')}
              aria-haspopup="dialog"
              onClick={() => { setSelected(day); dialog.current?.showModal() }}>
              {number}
              {day.events.slice(0, 2).map(({ event }) =>
                <span className="calendar-preview" key={event.id} data-kind={event.kind}>{event.title}</span>)}
              {count > 2 && <span className="calendar-more">+{count - 2} more</span>}
            </button>
          ) : <div className="calendar-day">{number}</div>}
        </td>
      )
    }),
    ...blanks((7 - (firstColumn + days.length) % 7) % 7, 'after'),
  ]
  return (
    <>
      <table className="calendar-grid" aria-label="Month calendar">
        <thead><tr>{weekdays.map(name => <th scope="col" key={name}>{name}</th>)}</tr></thead>
        <tbody>{Array.from({ length: cells.length / 7 }, (_, week) =>
          <tr key={week}>{cells.slice(week * 7, (week + 1) * 7)}</tr>)}</tbody>
      </table>
      <dialog className="calendar-dialog" ref={dialog} aria-labelledby="selected-day-heading">
        <div className="calendar-dialog-heading">
          <h2 id="selected-day-heading">Events on {selected && dayLabel.format(civil(selected.date))}</h2>
          <button type="button" className="calendar-icon-button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        {selected && <EventList list={selected.events} />}
      </dialog>
    </>
  )
}

export function CalendarPage() {
  const [params, setParams] = useSearchParams()
  const filters = calendarQuery(params)
  const today = localDay(new Date(useNow()))
  const supplied = params.get('month') ?? ''
  const month = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(supplied) ? supplied : today.slice(0, 7)
  const narrow = useSyncExternalStore(watchSize, smallScreen, () => false)
  const layout = params.get('view') ?? (narrow ? 'agenda' : 'month')
  const agenda = layout === 'agenda'
  const first = month + '-01'
  const last = civil(first)
  last.setUTCMonth(last.getUTCMonth() + 1, 0)
  const monthDays = last.getUTCDate()
  const events = filterEvents(calendarEvents, params).map(place).sort((a, b) =>
    a.first.localeCompare(b.first) || a.event.start.localeCompare(b.event.start) || a.event.title.localeCompare(b.event.title))
  const days = Array.from({ length: monthDays }, (_, i) => {
    const date = month + '-' + String(i + 1).padStart(2, '0')
    return { date, events: events.filter(e => e.first <= date && e.last >= date) }
  })
  const empty = days.every(day => !day.events.length)
  const previous = events.map(e => e.last.slice(0, 7)).filter(m => m < month).sort().at(-1)
  const next = events.find(e => e.first.slice(0, 7) > month)?.first.slice(0, 7)
  const titles = facetOptions.flatMap(f => filters.getAll(f.key).map(value =>
    f.options.find(([id]) => id === value)?.[1] ?? value))
  const url = feedLink(params)

  function update(key: string, value: string) {
    const changed = new URLSearchParams(params)
    if (value) changed.set(key, value)
    else changed.delete(key)
    setParams(changed, { replace: true, preventScrollReset: true })
  }
  function toggle(key: string, value: string) {
    const changed = new URLSearchParams(params)
    if (changed.has(key, value)) changed.delete(key, value)
    else changed.append(key, value)
    setParams(changed, { replace: true, preventScrollReset: true })
  }
  function reset() {
    const changed = new URLSearchParams(params)
    for (const key of ['venue', 'topic', 'type', 'dates']) changed.delete(key)
    setParams(changed, { replace: true, preventScrollReset: true })
  }

  return (
    <section className="calendar-page">
      <title>Calendar · C4P</title>
      <header className="calendar-heading">
        <div><h1>Calendar</h1><p>Follow call deadlines, conference dates, and workshops.</p></div>
        <Subscribe url={url} key={url} />
      </header>
      <div className="calendar-controls">
        <details className="calendar-filters">
          <summary><SlidersHorizontal size={16} aria-hidden="true" /> Filters
            {titles.length > 0 && <span className="calendar-count">{titles.length}</span>}
          </summary>
          <div className="calendar-filter-fields">
            {facetOptions.map(f => {
              const selected = filters.getAll(f.key)
              const unknown = selected.filter(v => !f.options.some(([id]) => id === v))
              return (
                <fieldset key={f.key}><legend>{f.label}</legend>
                  {[...f.options, ...unknown.map(v => [v, v + ' (unavailable)'])].map(([value, name]) =>
                    <label className="checkbox" key={value}>
                      <input type="checkbox" checked={selected.includes(value)} onChange={() => toggle(f.key, value)} />
                      {name}
                    </label>)}
                </fieldset>
              )
            })}
          </div>
        </details>
        <label className="calendar-date-select">Show dates
          <select value={filters.get('dates') || 'all'} onChange={e => update('dates', e.target.value === 'all' ? '' : e.target.value)}>
            <option value="all">All dates</option>
            <option value="required">Required deadlines</option>
            <option value="attendance">Conference and workshop dates</option>
          </select>
        </label>
      </div>
      <div className="calendar-selection">
        <p aria-live="polite">{titles.length ? titles.join(' · ') : 'All conferences, topics and contribution types'}</p>
        {filters.size > 0 && <button className="text-button" onClick={reset}>Clear filters</button>}
      </div>
      <section className="calendar-sheet" aria-labelledby="calendar-month">
        <header className="calendar-toolbar">
          <div className="calendar-month-heading">
            <h2 id="calendar-month" aria-live="polite">{monthLabel.format(civil(first))}</h2>
            <div className="calendar-month-nav">
              <button className="calendar-icon-button" aria-label="Previous month" disabled={month === '1000-01'} onClick={() => update('month', addMonths(month, -1))}><ChevronLeft size={17} /></button>
              <button className="text-button" onClick={() => update('month', '')}>Today</button>
              <button className="calendar-icon-button" aria-label="Next month" disabled={month === '9999-12'} onClick={() => update('month', addMonths(month, 1))}><ChevronRight size={17} /></button>
            </div>
          </div>
          <div className="segments" role="group" aria-label="Calendar view">
            <button aria-pressed={!agenda} onClick={() => update('view', 'month')}>Month</button>
            <button aria-pressed={agenda} onClick={() => update('view', 'agenda')}>Agenda</button>
          </div>
        </header>
        {empty && (
          <div className="calendar-empty">
            <p>{events.length ? 'No matching dates this month.' : 'No dates match these filters yet.'}</p>
            <div>{previous && <button className="text-button" aria-label="Previous matching month" onClick={() => update('month', previous)}>← {monthLabel.format(civil(previous + '-01'))}</button>}
              {next && <button className="text-button" aria-label="Next matching month" onClick={() => update('month', next)}>{monthLabel.format(civil(next + '-01'))} →</button>}
            </div>
          </div>
        )}
        {agenda ? <div className="calendar-agenda">
          {days.map(day => {
            const items = day.events.filter(e => e.first === day.date || day.date === first)
            return items.length > 0 && (
              <section key={day.date} aria-label={dayLabel.format(civil(day.date))}>
                <h3>{dayLabel.format(civil(day.date))}</h3>
                <EventList list={items} />
              </section>
            )
          })}
        </div> : <MonthGrid days={days} today={today} />}
      </section>
    </section>
  )
}
