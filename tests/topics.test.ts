import assert from 'node:assert/strict'
import test from 'node:test'
import { calls } from '../src/catalog.ts'
import { topicGroups } from '../src/topics.ts'

test('the topic tree covers the catalog and each group has a unique ID', () => {
  const catalogTopics = new Set(calls.flatMap((call) => call.topics))
  const groupedTopics = new Set(topicGroups.flatMap((group) => group.topics))
  assert.deepEqual(groupedTopics, catalogTopics)
  const ids = topicGroups.map((group) => group.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const { id, topics } of topicGroups) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.equal(new Set(topics).size, topics.length, id)
  }
})
