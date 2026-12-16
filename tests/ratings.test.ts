import assert from 'node:assert/strict'
import test from 'node:test'
import { calls, context, validateCatalog } from '../src/catalog.ts'
import type { Rating, Venue } from '../src/catalog.ts'
import { directory } from '../src/data/directory.ts'
import {
  canShowCallGrade,
  matchesRatings,
  ratingKey,
  ratingOptions,
} from '../src/ratings.ts'
import { searchCalls } from '../src/search.ts'

const now = Date.parse('2026-12-10')
const first: Rating = {
  system: 'First',
  value: 'A',
  round: '2022',
  url: 'https://example.org/first',
}
const second: Rating = {
  system: 'Second',
  value: 'A',
  round: '2025',
  url: 'https://example.org/second',
}
const venue = (ratings: Rating[]): Venue => ({
  id: 'venue',
  name: 'Research venue',
  acronym: 'RV',
  ratings,
})

test('named grades stay distinct across sources and combine using OR', () => {
  const b = { ...first, value: 'B' }
  const selected = new Set([
    ratingKey(first),
    ratingKey({ ...second, value: 'B' }),
  ])
  assert.ok(matchesRatings(venue([first]), selected))
  assert.ok(matchesRatings(venue([b, { ...second, value: 'B' }]), selected))
  assert.equal(matchesRatings(venue([b, second]), selected), false)
  assert.equal(matchesRatings(venue([]), selected), false)
  assert.ok(matchesRatings({ ...venue([]), ratings: undefined }, new Set()))
  assert.deepEqual(
    ratingOptions([venue([first, second]), venue([b, second])]),
    [
      { system: 'First', values: ['A', 'B'] },
      { system: 'Second', values: ['A'] },
    ],
  )
  assert.notEqual(
    ratingKey({ system: 'A:B', value: 'C' }),
    ratingKey({ system: 'A', value: 'B:C' }),
  )
})

test('source-qualified selections survive a shared URL and respect other filters', () => {
  const shared = new URL('https://example.org/search/')
  for (const value of ['A', 'B'])
    shared.searchParams.append('rating', ratingKey({ system: 'ICORE', value }))
  const params = new URL(shared.href).searchParams
  params.set('type', 'Research paper')
  params.set('from', '2027-01-01')
  params.set('to', '2027-04-02')
  params.set('topic', 'Computing education')
  assert.deepEqual(
    searchCalls(params, now).map((call) => call.id),
    ['iticse-2027-computing-education-research', 'icer-2027-research-papers'],
  )
  params.set('rating', ratingKey({ system: 'ICORE', value: 'B' }))
  assert.deepEqual(
    searchCalls(params, now).map((call) => call.id),
    ['iticse-2027-computing-education-research'],
  )
})

test('a venue without a sourced rating is discoverable in an unfiltered search', (t) => {
  const record = calls.find((call) => call.id === 'edm-2027-jedm-track')!
  const { venue } = context(record)
  const ratings = venue.ratings
  t.after(() => {
    venue.ratings = ratings
  })
  delete venue.ratings
  const params = new URLSearchParams({ q: 'EDM' })
  assert.deepEqual(searchCalls(params, now, [record]), [record])
  params.set('rating', 'ICORE:B')
  assert.deepEqual(searchCalls(params, now, [record]), [])
})

test('workshops match their host’s rating and keep CORE grades on the main research track', () => {
  const params = new URLSearchParams({
    q: 'workshop',
    closed: '1',
    rating: 'ICORE:A',
  })
  const workshop = searchCalls(params, now).find(
    (call) => call.id === 'icer-2026-work-in-progress',
  )
  assert.ok(workshop)
  const { venue: host } = context(workshop)
  assert.equal(host.acronym, 'ICER')
  const grade = host.ratings![0]
  assert.equal(canShowCallGrade(workshop, grade), false)
  assert.equal(canShowCallGrade(workshop, { ...grade, system: 'CCF' }), false)
  assert.ok(canShowCallGrade(workshop, second))
  assert.equal(
    canShowCallGrade(
      calls.find((call) => call.id === 'aied-2027-late-breaking-results')!,
      grade,
    ),
    false,
  )
  assert.ok(
    canShowCallGrade(
      calls.find((call) => call.id === 'icer-2027-research-papers')!,
      grade,
    ),
  )
})

test('curation requires a grade, source, round and HTTPS record for each rating', () => {
  const data = structuredClone(directory)
  data.venues[0].ratings = [first, second]
  validateCatalog(data)
  for (const field of ['system', 'value', 'round', 'url'] as const) {
    data.venues[0].ratings = [{ ...first, [field]: ' ' }]
    assert.throws(() => validateCatalog(data), /rating/)
  }
  data.venues[0].ratings = [{ ...first, url: 'http://example.org/grade' }]
  assert.throws(() => validateCatalog(data), /HTTPS/)
  data.venues[0].ratings = [first, { ...first, value: 'B' }]
  assert.throws(() => validateCatalog(data), /Duplicate rating system/)
  for (const [current, previous] of [
    ['ICORE', 'core'],
    ['Independent', 'INDEPENDENT'],
  ]) {
    data.venues[0].ratings = [
      { ...first, system: current, round: '2026' },
      { ...second, system: previous, round: '2023' },
    ]
    assert.throws(() => validateCatalog(data), /Duplicate rating system/)
  }
})
