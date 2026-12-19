import assert from 'node:assert/strict'
import test from 'node:test'
import { calls } from '../src/catalog.ts'
import type { Call } from '../src/catalog.ts'
import { searchCalls, validRange } from '../src/search.ts'

const now = Date.parse('2026-12-10')
const query = (params: string | Record<string, string>) =>
  new URLSearchParams(params)
const ids = (records: Call[]) => records.map((call) => call.id)

test('a shared search restores keyword, topic, type and inclusive organizer dates', () => {
  const params = query({
    q: 'iTiCSE   2027 intervention',
    topic: 'Classroom practice',
    type: 'Experience report',
    from: '2027-01-11',
    to: '2027-01-11',
  })
  const url = new URL('https://example.org/c4p/search/')
  url.search = params.toString()
  const restored = new URL(url.href).searchParams
  assert.deepEqual([...restored.entries()], [...params.entries()])
  assert.deepEqual(ids(searchCalls(restored, now)), [
    'iticse-2027-experience-reports-and-tools',
  ])
  restored.set('topic', 'AI in education')
  assert.deepEqual(searchCalls(restored, now), [])
})

test('areas and individual topics match either contribution type', () => {
  const record = (id: string, type: string, topic: string): Call => ({
    ...calls[0],
    id,
    type,
    topics: [topic],
  })
  const records = [
    record('testing', 'Tool paper', 'Software testing'),
    record('games', 'Experience report', 'Game design'),
    record('teaching', 'Experience report', 'Classroom practice'),
    record('assessment', 'Tool paper', 'Assessment'),
    record('wrong-type', 'Research paper', 'Game design'),
    record('wrong-topic', 'Tool paper', 'Accessibility'),
  ]
  const params = query({ area: 'software-engineering', closed: '1' })
  params.append('area', 'games')
  params.append('topic', 'Classroom practice')
  params.append('topic', 'Assessment')
  params.append('type', 'Tool paper')
  params.append('type', 'Experience report')
  assert.deepEqual(ids(searchCalls(params, now, records)).sort(), [
    'assessment',
    'games',
    'teaching',
    'testing',
  ])
})

test('unavailable selections cannot broaden a shared search', () => {
  for (const filters of ['area=removed', 'topic=removed', 'type=removed']) {
    assert.deepEqual(searchCalls(query(filters), now), [])
  }
})

test('keywords match across the official conference name, track title and topics', () => {
  const examples = calls.filter((call) =>
    [
      'aied-2027-late-breaking-results',
      'iticse-2027-experience-reports-and-tools',
    ].includes(call.id),
  )
  assert.deepEqual(ids(searchCalls(query({ q: 'AI' }), now, examples)), [
    'aied-2027-late-breaking-results',
  ])
  assert.deepEqual(
    ids(
      searchCalls(query({ q: 'INNOVATION reports classroom' }), now, examples),
    ),
    ['iticse-2027-experience-reports-and-tools'],
  )
  const workshop = searchCalls(
    query({ q: 'work-in-progress', closed: '1' }),
    now,
  )
  assert.ok(workshop.some((call) => call.workshop))
})

test('an unpublished deadline remains discoverable until a date bound is applied', () => {
  const params = query({ q: 'AIED late breaking' })
  assert.deepEqual(ids(searchCalls(params, now)), [
    'aied-2027-late-breaking-results',
  ])
  params.set('from', '2026-12-01')
  assert.deepEqual(searchCalls(params, now), [])
})

test('closed calls require explicit inclusion and order from most recently closed', () => {
  const regular = calls[0]
  const dated = (id: string, date: string): Call => ({
    ...regular,
    id,
    milestones: [{ label: 'Paper', date, kind: 'required' }],
  })
  const records = [
    { ...regular, id: 'unknown', milestones: [] },
    dated('older', '2026-09-10'),
    dated('later', '2027-05-10'),
    dated('recent', '2026-10-10'),
    dated('first', '2027-01-10'),
  ]
  assert.deepEqual(ids(searchCalls(query(''), now, records)), [
    'first',
    'later',
    'unknown',
  ])
  assert.deepEqual(ids(searchCalls(query('closed=1'), now, records)), [
    'first',
    'later',
    'unknown',
    'recent',
    'older',
  ])
  assert.deepEqual(
    ids(searchCalls(query('closed=1&to=2026-09-10'), now, records)),
    ['older'],
  )
})

test('date bounds use the next eligible round and skip published future openings', () => {
  const round: Call = {
    ...calls[0],
    milestones: [
      {
        round: 'Winter',
        label: 'Abstract',
        kind: 'required',
        date: '2026-11-01',
      },
      { round: 'Spring', label: 'Paper', kind: 'required', date: '2027-03-15' },
    ],
  }
  const params = query('from=2027-03-15&to=2027-03-15')
  assert.deepEqual(searchCalls(params, now, [round]), [round])
  round.milestones.push({
    kind: 'opens',
    label: 'Spring opens',
    date: '2027-01-01T10:00:00Z',
    round: 'Spring',
  })
  assert.deepEqual(searchCalls(params, now, [round]), [])
  assert.deepEqual(searchCalls(query(''), now, [round]), [round])
  assert.deepEqual(
    searchCalls(params, Date.parse('2027-01-01T10:00:00Z'), [round]),
    [round],
  )
  round.milestones.pop()
  round.awaitingOpening = true
  assert.deepEqual(searchCalls(params, now, [round]), [])
  assert.deepEqual(searchCalls(query(''), now, [round]), [round])
})

test('malformed, impossible, and inverted date bounds cannot silently broaden a search', () => {
  for (const value of [
    'from=2027-02-29',
    'to=not-a-date',
    'from=2027-01-01T00:00:00Z',
    'from=2027-06-01&to=2027-05-31',
  ]) {
    const params = query(value)
    assert.equal(validRange(params), false)
    assert.deepEqual(searchCalls(params, now), [])
  }
  assert.equal(validRange(query('from=&to=2028-02-29')), true)
})

test('destination filters match a single host of a multi-country edition', () => {
  const params = query({
    view: 'map',
    continent: 'Asia',
    country: 'Japan',
    closed: '1',
  })
  const ijcai = calls.filter((call) => call.edition === 'ijcai-2027')
  assert.ok(ijcai.length)
  assert.equal(searchCalls(params, now, ijcai).length, ijcai.length)
  params.set('city', 'Hengqin')
  assert.deepEqual(searchCalls(params, now, ijcai), [])
  params.set('country', 'China')
  assert.equal(searchCalls(params, now, ijcai).length, ijcai.length)
})

test('map view alone keeps all calls and unavailable locations never broaden results', () => {
  assert.deepEqual(
    searchCalls(query('view=map'), now),
    searchCalls(query(''), now),
  )
  assert.deepEqual(searchCalls(query('country=removed'), now), [])
})
