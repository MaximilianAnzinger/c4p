import test from 'node:test'
import assert from 'node:assert/strict'
import { validateCatalog } from '../src/catalog.ts'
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
