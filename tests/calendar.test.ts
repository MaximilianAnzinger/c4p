import assert from 'node:assert/strict'
import test from 'node:test'
import { attendanceRange, calendarEvents, projectCalendar } from '../src/calendar-data.ts'
import { calendarQuery, filterEvents } from '../src/calendar.ts'
import { formatEventDates, validateCatalog } from '../src/catalog.ts'
import { directory } from '../src/data/directory.ts'

test('calendar URLs encode only durable interests and date kinds', () => {
  const params = new URLSearchParams(
    'month=2027-01&venue=iticse&topic=AI+in+education&venue=icer&venue=iticse&type=&view=agenda&dates=required',
  )
  assert.equal(
    calendarQuery(params).toString(),
    'venue=icer&venue=iticse&topic=AI+in+education&dates=required',
  )
  assert.equal(calendarQuery(new URLSearchParams('dates=all')).toString(), '')
})

test('topic and type must match the same call before the host conference qualifies', () => {
  const params = new URLSearchParams({
    venue: 'icer',
    topic: 'Work in progress',
    type: 'Research paper',
    dates: 'attendance',
  })
  assert.deepEqual(filterEvents(calendarEvents, params), [])
  params.append('type', 'Workshop paper')
  const found = filterEvents(calendarEvents, params)
  assert.deepEqual(found.map(({ title, start, end }) => [title, start, end]), [
    ['ICER 2026 · Conference', '2026-08-11', '2026-08-15'],
    ['Work in Progress Workshop · ICER 2026', '2026-08-11', '2026-08-12'],
  ])
})

test('a series selection spans editions and retains all required milestones', () => {
  const params = new URLSearchParams(
    'venue=iticse&venue=icer&type=Research+paper&dates=required',
  )
  const found = filterEvents(calendarEvents, params)
  assert.deepEqual(
    new Set(found.map((event) => event.venue)),
    new Set(['iticse', 'icer']),
  )
  const papers = found.filter(
    (event) => event.url === '/calls/iticse-2027-computing-education-research/',
  )
  assert.deepEqual(papers.map((event) => event.start), [
    '2027-01-12T11:59:00Z',
    '2027-01-19T11:59:00Z',
  ])
  assert.match(papers[0].sourceDate, /11 Jan 2027.*23:59 AoE/)
  assert.ok(found.some((event) => event.url.includes('iticse-2026')))
})

test('a date-only cutoff has an instant, a date-only notification stays all-day', () => {
  const found = calendarEvents.filter(
    (event) => event.url === '/calls/icer-2026-work-in-progress/',
  )
  const application = found.find((event) => event.kind === 'required')!
  const notice = found.find((event) => event.title.startsWith('Notification'))!
  assert.equal(application.start, '2026-06-20T11:59:59Z')
  assert.match(application.sourceDate, /19 Jun 2026.*End of day AoE/)
  assert.equal(notice.start, '2026-06-26')
})

test('an extension, rename, and reorder preserve the event ID across snapshots', () => {
  const data = structuredClone(directory)
  const call = data.calls[0]
  const milestone = call.milestones[0]
  const event = calendarEvents.find(
    (item) => item.url.includes(call.id) && item.title.startsWith(milestone.label),
  )!
  milestone.label = 'Abstract submission'
  milestone.previousDate = milestone.date
  milestone.date = '2027-01-14T23:59:00-12:00'
  call.milestones.reverse()
  validateCatalog(data)
  const same = projectCalendar(data).filter((item) => item.id === event.id)
  assert.equal(same.length, 1)
  assert.equal(same[0].start, '2027-01-15T11:59:00Z')
  assert.ok(same[0].title.startsWith(milestone.label))
})

test('a currently empty required feed receives a newly published milestone', () => {
  const params = new URLSearchParams('venue=aied&dates=required')
  const data = structuredClone(directory)
  const call = data.calls.find((item) => item.id === 'aied-2027-late-breaking-results')!
  data.calls = [call]
  call.milestones = []
  assert.deepEqual(filterEvents(projectCalendar(data), params), [])
  call.milestones.push({
    id: 'paper',
    label: 'Paper',
    date: '2027-02-01',
    kind: 'required',
  })
  const published = filterEvents(projectCalendar(data), params)
  assert.equal(published.length, 1)
  assert.match(published[0].sourceDate, /AoE .*assumed/)
})

test('a series can have attendance dates before any call appears', () => {
  const data = structuredClone(directory)
  data.calls = []
  data.editions = data.editions.filter(e => e.id === 'aied-2027')
  const events = projectCalendar(data)
  assert.equal(events.length, data.editions.length)
  assert.equal(filterEvents(events, new URLSearchParams('venue=aied')).length, 1)
  assert.deepEqual(filterEvents(events, new URLSearchParams('topic=AI+in+education')), [])
  delete data.editions[0].eventDates
  assert.equal(projectCalendar(data).length, events.length - 1)
})

test('rejects invalid attendance ranges and duplicate milestone IDs within a call', () => {
  const data = structuredClone(directory)
  const edition = data.editions[0]
  for (const end of ['2027-07-11', '2027-06-31', '2027-09-10T00:00:00Z']) {
    edition.eventDates = { start: '2027-07-12', end }
    assert.throws(() => validateCatalog(data), /Invalid attendance dates/)
  }
  delete edition.eventDates
  const call = data.calls[0]
  call.milestones[0].id = 'explicit'
  call.milestones[1].id = call.milestones[0].id
  assert.throws(() => validateCatalog(data), /duplicate ID/)
})

test('attendance uses exact catalog dates and keeps qualified dates for the detail page', () => {
  assert.deepEqual(attendanceRange('29 February–2 March 2028'), { start: '2028-02-29', end: '2028-03-02' })
  assert.deepEqual(attendanceRange('3 July 2027'), { start: '2027-07-03', end: '2027-07-03' })
  for (const text of ['Early November 2027 (tentative)', '12 or 13 July 2027', '30 February 2027', '19–18 July 2027']) {
    assert.equal(attendanceRange(text), undefined)
  }
})

test('an organizer note preserves the qualified attendance dates and original display', () => {
  const edition = directory.editions.find(e => e.id === 'esem-2026')!
  assert.equal(formatEventDates(edition.eventDates), '8–9 October 2026 (ESEM at ESEIW)')
  const host = calendarEvents.find(e => e.id === 'conference.esem-2026')!
  assert.equal(host.start, '2026-10-08')
  assert.equal(host.end, '2026-10-10')
})
