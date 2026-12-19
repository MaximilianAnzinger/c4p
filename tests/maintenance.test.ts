import test from 'node:test'
import assert from 'node:assert/strict'
import { calls, context, callPath } from '../src/catalog.ts'
import {
  unreported,
  confirmed,
  findReport,
  reminder,
  site,
} from '../scripts/maintenance.ts'

test('reuse the reporter thread and only escalate consecutive missing responses', () => {
  const call = calls[0]
  const issue = {
    number: 1,
    labels: [{ name: 'cfp-data' }],
    title: 'Correction',
    body: site + callPath(call),
    author: { login: 'reporter' },
  }
  assert.equal(
    findReport([{ ...issue, labels: [] }], context(call).edition),
    undefined,
  )
  const first = {
    author: { login: 'app/github-actions' },
    body: '- <' + call.cfp + '>',
  }
  assert.deepEqual(unreported([call.cfp, 'https://new.example'], [first]), [
    'https://new.example',
  ])
  assert.equal(findReport([issue], context(call).edition), issue)
  assert.equal(confirmed('', call.cfp, 404), false)
  assert.equal(confirmed('- Reported: <' + call.cfp + '>', call.cfp, 404), true)
  assert.equal(confirmed('- Missing: <' + call.cfp + '>', call.cfp, 410), true)
  assert.equal(confirmed('- Missing: <' + call.cfp + '>', call.cfp, 403), false)
})

test('prioritize approaching cutoffs and skip closed calls', () => {
  const call = {
    ...calls[0],
    awaitingOpening: false,
    checked: '2026-10-01',
    milestones: [
      { kind: 'required' as const, label: 'Paper', date: '2026-12-10' },
    ],
  }
  assert.equal(reminder(call, Date.parse('2026-12-05')), 'Check for extension')
  assert.equal(reminder(call, Date.parse('2026-12-15')), undefined)
})
