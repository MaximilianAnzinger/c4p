import assert from 'node:assert/strict'
import test from 'node:test'
import { calls, validateCatalog } from '../src/catalog.ts'
import type { Milestone } from '../src/catalog.ts'
import { directory } from '../src/data/directory.ts'
import { directorySchedule } from '../src/directorySchedule.ts'
import {
  deadlineInstant,
  deadlineState,
  formatMilestoneDate,
} from '../src/deadlines.ts'

const abstract: Milestone = {
  label: 'Abstract registration',
  kind: 'required',
  date: '2027-01-11T23:59:00-12:00',
  zone: 'AoE',
}
const paper: Milestone = {
  label: 'Paper',
  kind: 'required',
  date: '2027-01-18T17:00:00+01:00',
}

test('the directory groups organizer dates, then orders calls within each date by cutoff instant', () => {
  const records = [
    '2027-02-01T23:59:00-12:00',
    '2027-02-02T23:59:00+13:00',
    '2027-02-01T23:59:00Z',
  ].map((date, index) => ({
    ...calls[index],
    milestones: [{ ...paper, date }],
  }))
  const open = directorySchedule(records, 'Upcoming', Date.parse('2027-01-31'))
  const closed = directorySchedule(records, 'Closed', Date.parse('2027-02-04'))
  assert.deepEqual(
    open.groups.map(({ key, rows }) => [key, rows.map((row) => row.call.id)]),
    [
      ['2027-02-01', [records[2].id, records[0].id]],
      ['2027-02-02', [records[1].id]],
    ],
  )
  assert.deepEqual(
    closed.groups.map(({ key, rows }) => [key, rows.map((row) => row.call.id)]),
    [
      ['2027-02-02', [records[1].id]],
      ['2027-02-01', [records[0].id, records[2].id]],
    ],
  )
})

test('Upcoming shows the first required deadline even before submissions open', () => {
  const now = Date.parse('2026-12-16')
  const las = calls.find((call) => call.id === 'las-2027-research-papers')!
  const opening: Milestone = {
    kind: 'opens',
    date: '2027-01-01',
    label: 'Portal opens',
  }
  const dated = { ...las, id: 'dated', milestones: [opening, paper, abstract] }
  const undated = { ...las, id: 'undated', milestones: [opening] }
  const records = [las, dated, undated]
  const { groups, counts } = directorySchedule(records, 'Upcoming', now)
  assert.deepEqual(counts, { Upcoming: 2, Announced: 1, Closed: 0 })
  assert.deepEqual(
    groups.map(({ day, rows }) => [day, rows[0].call.id, rows[0].label]),
    [
      ['2027-01-11', dated.id, 'Opens later · Abstract registration'],
      ['2027-01-30', las.id, 'Opens later · Required abstract'],
    ],
  )
  const announced = directorySchedule(records, 'Announced', now)
  assert.equal(announced.groups[0].rows[0].call, undated)
})

test('an opening without a cutoff cannot hide another round’s deadline', () => {
  const opening: Milestone = {
    kind: 'opens',
    date: '2027-01-01',
    label: 'Portal opens',
    round: 'Winter',
  }
  const cutoff = { ...paper, round: 'Spring' }
  const call = { milestones: [opening, cutoff], awaitingOpening: true }
  const now = Date.parse('2026-12-16')
  assert.equal(deadlineState(call, now).milestone, opening)
  assert.equal(deadlineState(call, now, 'cutoff').milestone, cutoff)
})

test('a mandatory registration limits new authors even when the paper remains due later', () => {
  const call = { milestones: [paper, abstract] }
  const cutoff = Date.parse('2027-01-12T11:59:00Z')
  assert.equal(deadlineInstant(abstract), cutoff)
  assert.equal(deadlineState(call, cutoff - 60_000).milestone, abstract)
  assert.equal(deadlineState(call, cutoff).status, 'Open')
  assert.equal(deadlineState(call, cutoff + 60_000).status, 'Closed')
})

test('optional registration leaves the paper deadline in force', () => {
  const call = {
    milestones: [{ ...abstract, kind: 'optional' as const }, paper],
  }
  const state = deadlineState(call, Date.parse('2027-01-15'))
  assert.equal(state.status, 'Open')
  assert.equal(state.milestone, paper)
  assert.equal(state.instant, Date.parse('2027-01-18T16:00:00Z'))
  assert.equal(formatMilestoneDate(paper), '18 Jan 2027 · 17:00 UTC+01:00')
})

test('date-only cutoffs include the last millisecond of the AoE date and disclose the fallback', () => {
  const dated: Milestone = { ...paper, date: '2027-04-15' }
  const call = { milestones: [dated] }
  const last = Date.parse('2027-04-16T11:59:59.999Z')
  assert.equal(deadlineInstant(dated), last)
  assert.equal(deadlineState(call, last).status, 'Open')
  assert.equal(deadlineState(call, last + 1).status, 'Closed')
  assert.match(formatMilestoneDate(dated), /End of day AoE.*assumed/)
  assert.match(formatMilestoneDate({ ...dated, kind: 'optional' }), /assumed/)
  assert.equal(
    formatMilestoneDate({ ...dated, zone: 'AoE' }),
    '15 Apr 2027 · End of day AoE (UTC−12)',
  )
  assert.equal(
    formatMilestoneDate({ ...dated, kind: 'information' }),
    '15 Apr 2027',
  )
  assert.equal(
    deadlineInstant({ ...dated, zone: 'UTC' }),
    Date.parse('2027-04-15T23:59:59.999Z'),
  )
})

test('a verified extension replaces the original cutoff and can reopen a round', () => {
  const extended = {
    ...paper,
    previousDate: paper.date,
    date: '2027-01-25T17:00:00+01:00',
  }
  const duringExtension = Date.parse('2027-01-21')
  assert.equal(
    deadlineState({ milestones: [paper] }, duringExtension).status,
    'Closed',
  )
  assert.equal(
    deadlineState({ milestones: [extended] }, duringExtension).status,
    'Open',
  )
  const data = structuredClone(directory)
  data.calls[0].milestones = [extended]
  validateCatalog(data)
  for (const invalid of ['2027-02-31', extended.date, '2027-02-02']) {
    extended.previousDate = invalid
    assert.throws(() => validateCatalog(data), /Invalid previous deadline/)
  }
})

test('sorts eligible rounds by each first mandatory cutoff and preserves the last closed round', () => {
  const first = { ...abstract, round: 'Winter' }
  const last = { ...abstract, date: '2027-03-15', round: 'Spring' }
  const call = { milestones: [last, { ...paper, round: 'Winter' }, first] }
  assert.equal(deadlineState(call, Date.parse('2027-01-01')).round, 'Winter')
  assert.equal(deadlineState(call, Date.parse('2027-02-01')).round, 'Spring')
  const after = deadlineState(call, Date.parse('2027-04-01'))
  assert.equal(after.status, 'Closed')
  assert.equal(after.milestone, last)
})

test('a named round with unpublished cutoffs stays announced after another round closes', () => {
  const call = {
    milestones: [
      { ...abstract, round: 'Winter' },
      { ...paper, round: 'Spring', kind: 'information' as const },
    ],
  }
  assert.equal(
    deadlineState(call, Date.parse('2027-02-01')).status,
    'Deadline to be announced',
  )
})

test('a later round becomes actionable precisely when the organizer opens it', () => {
  const opening: Milestone = {
    label: 'Spring submissions open',
    date: '2027-03-01T10:00:00Z',
    zone: 'UTC',
    kind: 'opens',
    round: 'Spring',
  }
  const cutoff: Milestone = { ...paper, date: '2027-03-15', round: 'Spring' }
  const call = {
    milestones: [{ ...abstract, round: 'Winter' }, cutoff, opening],
  }
  const at = deadlineInstant(opening)
  assert.equal(deadlineState(call, Date.parse('2027-01-01')).round, 'Winter')
  assert.deepEqual(deadlineState(call, at - 1), {
    status: 'Opens later',
    round: 'Spring',
    milestone: opening,
    instant: at,
  })
  assert.equal(deadlineState(call, at).status, 'Open')
  assert.equal(deadlineState(call, at).milestone, cutoff)
  assert.equal(formatMilestoneDate(opening), '1 Mar 2027 · 10:00 UTC')
  const data = structuredClone(directory)
  data.calls[0].milestones = call.milestones
  validateCatalog(data)
  opening.date = '2027-03-01'
  validateCatalog(data)
  const midnight = Date.parse('2027-03-01T00:00:00Z')
  assert.equal(deadlineState(call, midnight - 1).status, 'Opens later')
  assert.equal(deadlineState(call, midnight).status, 'Open')
  assert.match(formatMilestoneDate(opening), /Start of day UTC.*time assumed/)
  opening.date = '2027-03-17'
  assert.throws(() => validateCatalog(data), /Invalid round opening/)
})

test('a rolling presentation has no submission cutoff and is archived after its edition', () => {
  const rolling = { milestones: [], rollingPresentationThrough: '2027-10-20' }
  const end = deadlineInstant({ date: rolling.rollingPresentationThrough })
  assert.deepEqual(deadlineState(rolling, end), { status: 'Open' })
  assert.deepEqual(deadlineState(rolling, end + 1), {
    status: 'Closed',
    instant: end,
  })
  const data = structuredClone(directory)
  Object.assign(data.calls[0], rolling)
  validateCatalog(data)
  data.calls[0].milestones = [paper]
  assert.throws(() => validateCatalog(data), /Invalid rolling presentation/)
})
test('a published cutoff does not open a call whose submission portal is explicitly pending', () => {
  const call = { awaitingOpening: true, milestones: [paper] }
  const cutoff = deadlineInstant(paper)
  assert.equal(deadlineState(call, cutoff - 60_000).status, 'Opens later')
  assert.equal(deadlineState(call, cutoff + 60_000).status, 'Closed')
  assert.equal(
    deadlineState({ ...call, awaitingOpening: false }, cutoff).status,
    'Open',
  )
  assert.equal(deadlineState({ ...call, milestones: [] }).status, 'Opens later')
})

test('verified calls exercise mandatory registration, a closed workshop and an unannounced deadline', () => {
  const now = Date.parse('2026-12-10')
  const lookup = (id: string) =>
    deadlineState(
      calls.find((call) => call.id === id)!,
      now,
    )
  assert.equal(
    lookup('iticse-2027-computing-education-research').milestone?.label,
    'Required abstract (up to 250 words)',
  )
  assert.equal(
    lookup('aied-2027-late-breaking-results').status,
    'Deadline to be announced',
  )
  assert.equal(
    deadlineState(
      calls.find((call) => call.workshop)!,
      now,
    ).status,
    'Closed',
  )
})
