import assert from 'node:assert/strict'
import test from 'node:test'
import { calls, type Call } from '../src/catalog.ts'
import { searchWithFacets } from '../src/search.ts'

const now = Date.parse('2026-12-10T12:00Z')
const base: Call = {
  ...calls[0],
  id: 'tool',
  edition: 'iticse-2027',
  title: 'Fixture',
  type: 'Tool paper',
  topics: ['Accessibility', 'Accessibility', 'Interaction design'],
  milestones: [{ label: 'Paper', date: '2027-01-10', kind: 'required' }],
}

test('each option counts distinct calls under all the other active filters', () => {
  const records = [
    base,
    { ...base, id: 'report', type: 'Experience report' },
    { ...base, id: 'testing', topics: ['Software testing'] },
    { ...base, id: 'other-rating', edition: 'icer-2027' },
    { ...base, id: 'later', awaitingOpening: true },
    { ...base, id: 'unannounced', milestones: [] },
    {
      ...base,
      id: 'closed',
      milestones: [],
      rollingPresentationThrough: '2026-12-01',
    },
    { ...base, id: 'other-keyword', title: 'Other' },
  ]
  const params = new URLSearchParams({
    q: 'fixture',
    area: 'hci',
    topic: 'Accessibility',
    type: 'Tool paper',
    rating: 'ICORE:B',
    open: '1',
  })
  const { results, counts } = searchWithFacets(params, now, records)
  assert.deepEqual(results, [base])
  assert.equal(counts.topic.get('Accessibility'), 1)
  assert.equal(counts.topic.get('Software testing'), 1)
  assert.equal(counts.area.get('hci'), 1)
  assert.equal(counts.area.get('society'), 1)
  assert.equal(counts.area.get('software-engineering'), 1)
  assert.deepEqual(
    counts.type,
    new Map([
      ['Tool paper', 1],
      ['Experience report', 1],
    ]),
  )
  assert.equal(counts.rating.get('ICORE:B'), 1)
  assert.equal(counts.rating.get('ICORE:A'), 1)
  assert.deepEqual(
    counts.status,
    new Map([
      ['all', 4],
      ['active', 3],
      ['open', 1],
    ]),
  )

  params.set('from', '2027-01-10')
  params.set('to', '2027-01-10')
  assert.equal(
    searchWithFacets(params, now, records).counts.status.get('all'),
    1,
  )
  params.set('from', '2027-01-11')
  const invalid = searchWithFacets(params, now, records)
  assert.deepEqual(invalid.results, [])
  assert.ok(
    Object.values(invalid.counts).every((options) => options.size === 0),
  )
})

test('open now follows portal opening, inclusive cutoff, and rolling eligibility', () => {
  const start = '2026-12-10T12:00:00Z'
  const end = '2026-12-12T12:00:00Z'
  const round: Call = {
    ...base,
    milestones: [
      { label: 'Portal', date: start, kind: 'opens' },
      { label: 'Paper', date: end, kind: 'required' },
    ],
  }
  const rolling = {
    ...base,
    id: 'rolling',
    milestones: [],
    rollingPresentationThrough: '2026-12-20',
  }
  const params = new URLSearchParams('open=1&closed=1')
  const run = (time: number) => searchWithFacets(params, time, [round, rolling])
  assert.deepEqual(run(Date.parse(start) - 1).results, [rolling])
  assert.deepEqual(run(Date.parse(start)).results, [round, rolling])
  assert.deepEqual(run(Date.parse(end)).results, [round, rolling])
  assert.deepEqual(run(Date.parse(end) + 1).results, [rolling])
  assert.deepEqual(run(Date.parse('2027-01-01')).results, [])
  assert.equal(run(Date.parse(end) + 1).counts.status.get('all'), 2)
})

test('geography restricts counts as well as result rows', () => {
  const params = new URLSearchParams({ region: 'Northern Europe', view: 'map' })
  const { results, counts } = searchWithFacets(params, now, [
    base,
    { ...base, edition: 'icer-2027' },
    { ...base, edition: 'icl-2027-online' },
  ])
  assert.deepEqual(results, [base])
  assert.equal(counts.status.get('all'), 1)
  assert.equal(counts.type.get(base.type), 1)
})
