import assert from 'node:assert/strict'
import test from 'node:test'
import { keywordMatcher } from '../src/keywords.ts'

test('abbreviations and spelled-out research terms work in both directions', () => {
  for (const [short, phrase] of [
    ['HCI', 'human-computer interaction'],
    ['ML', 'machine learning'],
    ['NLP', 'natural language processing'],
  ]) {
    assert.ok(keywordMatcher(short + ' paper')('Papers on ' + phrase))
    assert.ok(keywordMatcher(phrase + ' paper')('Papers on ' + short))
    assert.ok(keywordMatcher(short)(short))
    assert.equal(keywordMatcher(short + ' workshop')(phrase), false)
  }
})

test('expands whole terms and keeps ordinary prefix and accent matching', () => {
  assert.equal(keywordMatcher('machine learning')('HTML or MLOps'), false)
  assert.equal(
    keywordMatcher('ML')('Machine translation for language learning'),
    false,
  )
  assert.equal(keywordMatcher('HCI')('inhuman computer interaction'), false)
  assert.equal(keywordMatcher('NLP')('natural language processingtime'), false)
  assert.ok(keywordMatcher('iticse café c++')('C++ at the ITiCSE Cafeteria'))
  assert.ok(keywordMatcher('ICML')('ICML main track'))
  assert.ok(keywordMatcher('   ')(''))
})

test('alias phrases stay within a field, while additional keywords can match elsewhere', () => {
  assert.equal(
    keywordMatcher('ML')('Teaching machine', 'Learning resource'),
    false,
  )
  assert.ok(keywordMatcher('ML teaching')('Teaching tools', 'Machine learning'))
  assert.ok(
    keywordMatcher('machine resource')('Teaching machine', 'Learning resource'),
  )
})
