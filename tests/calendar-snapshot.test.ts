import assert from 'node:assert/strict'
import test from 'node:test'
import ICAL from 'ical.js'
import { calendarSnapshot } from '../scripts/calendar-snapshot.mjs'
import { calendarEvents } from '../src/calendar-data.ts'

test('the published snapshot carries the feed UID, UTC cutoff and exclusive attendance end', () => {
  const snapshot = calendarSnapshot(calendarEvents, '2026-12-16T12:27:31.123Z')
  assert.equal(snapshot.version, 2)
  assert.equal(snapshot.events.length, calendarEvents.length)
  const blocks = snapshot.events.map(event => event.block.replaceAll('\r\n ', ''))
  const abstract = blocks.find(block => block.includes('UID:milestone.iticse-2027-computing-education-research.abstract@'))
  assert.match(abstract, /DTSTART:20270112T115900Z\r\n/)
  assert.match(abstract, /DTSTAMP:20261216T122731Z\r\n/)
  const host = blocks.find(block => block.includes('UID:conference.iticse-2027@'))
  assert.match(host, /DTSTART;VALUE=DATE:20270712\r\nDTEND;VALUE=DATE:20270715\r\n/)
  assert.ok(snapshot.events.every(event => event.block.endsWith('END:VEVENT\r\n')))
})

test('calendar TEXT with Unicode and punctuation round trips through the published block', () => {
  const title = 'Résumé, papier; 教育 🌐\\\n'.repeat(12)
  const { events: [entry] } = calendarSnapshot([{ ...calendarEvents[0], title }], '2026-12-16T00:00:00Z')
  assert.ok(entry.block.split('\r\n').every(line => Buffer.byteLength(line) <= 75))
  assert.equal(new ICAL.Component(ICAL.parse(entry.block)).getFirstPropertyValue('summary'), title)
})
