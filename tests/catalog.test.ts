import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calls,
  callPath,
  editionPath,
  pagePaths,
  context,
  callStatus,
  validateCatalog,
} from '../src/catalog.ts'
import { directory } from '../src/data/directory.ts'

test('validates curated records before publishing', () => {
  validateCatalog()
  const data = structuredClone(directory)
  data.calls.push(data.calls[0])
  assert.throws(() => validateCatalog(data), /duplicate ID/)
  data.calls.pop()
  data.calls[0].edition = 'missing'
  assert.throws(() => validateCatalog(data), /Missing edition/)
  data.calls[0].edition = directory.calls[0].edition
  data.calls[0].milestones[0].date = '2027-02-31'
  assert.throws(() => validateCatalog(data), /Invalid date/)
})

test('edition and call paths are permanent and unique across years', () => {
  const paths = pagePaths()
  assert.equal(new Set(paths).size, paths.length)
  for (const call of calls) {
    assert.ok(paths.includes(callPath(call)))
    assert.ok(paths.includes(editionPath(context(call).edition)))
  }
})

test('past and announced calls are distinguishable in the archive', () => {
  const example = directory.calls[0]
  assert.equal(callStatus(example, Date.parse('2029-01-01')), 'Closed')
  assert.equal(
    callStatus({ ...example, milestones: [] }),
    'Deadline to be announced',
  )
})
