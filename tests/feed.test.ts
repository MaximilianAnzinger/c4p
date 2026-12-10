import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test } from 'node:test'
import type { AddressInfo } from 'node:net'
import ICAL from 'ical.js'
import type { CalendarSnapshot } from '../src/calendar.ts'
import { calendarEvents } from '../src/calendar-data.ts'
import { snapshotReader } from '../feed/catalog.ts'
import { calendarServer } from '../feed/http.ts'
import { serializeCalendar } from '../feed/ical.ts'

const initial: CalendarSnapshot = {
  version: 1,
  publishedAt: '2026-12-10T12:27:31.123Z',
  events: calendarEvents,
}

test('serializes UTC instants, date-only milestones and exclusive conference ranges', () => {
  const text = serializeCalendar(initial, new URLSearchParams('venue=iticse&topic=Computing+education'))
  const calendar = new ICAL.Component(ICAL.parse(text))
  const events = calendar.getAllSubcomponents('vevent')
  assert.ok(events.length > 0)
  const unfolded = text.replaceAll('\r\n ', '')
  assert.match(unfolded, /DTSTART:20270112T115900Z\r\n/)
  assert.match(unfolded, /DTSTART;VALUE=DATE:20270315\r\n/)
  assert.match(unfolded, /DTSTART;VALUE=DATE:20270712\r\nDTEND;VALUE=DATE:20270715\r\n/)
  assert.match(unfolded, /DTSTAMP:20261210T122731Z\r\n/)
  assert.ok(events.every((event) => String(event.getFirstPropertyValue('url')).startsWith('https://maximiliananzinger.github.io/c4p/')))
  assert.equal(new Set(events.map((event) => event.getFirstPropertyValue('uid'))).size, events.length)
})

test('calendar TEXT is escaped, UTF-8 lines are folded, and empty filters still yield a calendar', () => {
  const title = 'Résumé, papier; 教育 🌐\\\n'.repeat(12)
  const snapshot = { ...initial, events: [{ ...initial.events[0], title }] }
  const text = serializeCalendar(snapshot, new URLSearchParams())
  assert.ok(text.endsWith('\r\n'))
  assert.ok(text.split('\r\n').every((line) => Buffer.byteLength(line) <= 75 && !line.includes('\n')))
  const entry = new ICAL.Component(ICAL.parse(text)).getFirstSubcomponent('vevent')!
  assert.equal(entry.getFirstPropertyValue('summary'), title)
  const empty = new ICAL.Component(ICAL.parse(serializeCalendar(snapshot, new URLSearchParams('venue=unlisted'))))
  assert.equal(empty.getAllSubcomponents('vevent').length, 0)
  assert.ok(empty.getFirstSubcomponent('vtimezone'))
})

test('the HTTP feed shares refreshes, survives outages, and preserves identity across corrections', async (t) => {
  let time = Date.parse(initial.publishedAt)
  let requests = 0
  const original = initial.events.find((event) => event.kind === 'required')!
  let published: unknown
  const reader = snapshotReader('https://catalog.example/snapshot', async () => {
    requests++
    if (!published) return new Response(null, { status: 503 })
    return Response.json(published)
  }, () => time)
  const server = calendarServer(reader)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())))
  const address = server.address() as AddressInfo
  const url = new URL('/feed.ics?venue=' + original.venue, 'http://127.0.0.1:' + address.port)
  assert.equal((await fetch(new URL('/missing', url))).status, 404)
  assert.equal((await fetch(url, { method: 'POST' })).status, 405)
  const cold = await fetch(url)
  assert.equal(cold.status, 503)
  assert.equal(cold.headers.get('Retry-After'), '30')
  assert.equal((await fetch(url)).status, 503)
  assert.equal(requests, 1)

  time += 30_000
  published = { ...initial, events: [original] }
  await Promise.all([reader(), reader(), reader()])
  assert.equal(requests, 2)
  const active = await fetch(url)
  assert.equal(active.status, 200)
  assert.match(active.headers.get('Content-Type')!, /^text\/calendar/)
  const firstText = await active.text()
  const firstUid = new ICAL.Component(ICAL.parse(firstText)).getFirstSubcomponent('vevent')!.getFirstPropertyValue('uid')
  const etag = active.headers.get('ETag')!
  assert.ok(etag)
  const head = await fetch(url, { method: 'HEAD' })
  assert.equal(head.status, 200)
  assert.equal(head.headers.get('Content-Length'), String(Buffer.byteLength(firstText)))
  assert.equal(await head.text(), '')
  assert.equal((await fetch(url, { headers: { 'If-None-Match': etag } })).status, 304)

  time += 300_000
  published = { ...initial, events: [{ ...original, start: '2026-02-31' }] }
  assert.equal(await (await fetch(url)).text(), firstText)
  assert.equal(requests, 3)
  time += 30_000
  published = { ...initial, publishedAt: new Date(time).toISOString(), events: [{ ...original, start: '2027-02-15T12:00:00Z' }] }
  const corrected = await fetch(url, { headers: { 'If-None-Match': etag } })
  assert.equal(corrected.status, 200)
  assert.notEqual(corrected.headers.get('ETag'), etag)
  const updated = new ICAL.Component(ICAL.parse(await corrected.text())).getFirstSubcomponent('vevent')!
  assert.equal(updated.getFirstPropertyValue('uid'), firstUid)
  assert.equal(String(updated.getFirstPropertyValue('dtstart')), '2027-02-15T12:00:00Z')
})
