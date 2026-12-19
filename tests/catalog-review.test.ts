import test from 'node:test'
import assert from 'node:assert/strict'
import { directory } from '../src/data/directory.ts'
import { compare } from '../scripts/catalog-review.ts'

test('catalog review distinguishes edits from removed records and broken routes', () => {
  const next = structuredClone(directory)
  const review = () => compare(directory, next, ['/old/'], ['/old/'])
  assert.deepEqual(review().lines, [])
  next.calls[0].milestones[0].date = '2030-01-01'
  assert.match(review().lines.join('\n'), / -> .*2030-01-01/)
  assert.equal(review().blocked, false)
  assert.equal(compare(directory, next, ['/old/'], ['/new/']).blocked, true)
  next.calls.pop()
  assert.equal(review().blocked, true)
})
