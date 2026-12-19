import test from 'node:test'
import assert from 'node:assert/strict'
import { editions, validateCatalog } from '../src/catalog.ts'
import { directory } from '../src/data/directory.ts'
import { placesFor } from '../src/locations.ts'
import countries from '../src/assets/countries.json' with { type: 'json' }

test('every host country has a matching map outline', () => {
  for (const { country } of editions.flatMap(placesFor)) {
    if (country) assert.ok(Object.hasOwn(countries, country), country)
  }
})

function places(id: string) {
  return placesFor(editions.find((e) => e.id === id)!)
}

test('map locations preserve multiple hosts and normalize aliases', () => {
  assert.deepEqual(
    places('ijcai-2027').map((p) => p.country),
    ['Japan', 'China'],
  )
  assert.deepEqual(places('aaai-2027'), places('fse-2026'))
  assert.equal(places('cscw-2027')[0].country, 'United States')
  assert.equal(places('ilrn-2027')[0].city, 'Daegu')
})

test('incomplete announcements and online events have no invented pins', () => {
  assert.deepEqual(places('neurips-2027'), [{ continent: 'Europe' }])
  assert.equal(places('iclr-2027')[0].lat, undefined)
  assert.deepEqual(places('lrec-2028'), [])
  assert.deepEqual(places('icl-2027-online'), [])
})

test('changing organizer wording does not change a host', () => {
  const dublin = editions.find((e) => e.id === 'icse-2027')!
  assert.deepEqual(
    placesFor({ ...dublin, location: 'Dublin, IE' }),
    placesFor(dublin),
  )
  assert.deepEqual(dublin.placeIds, ['dublin'])
})

test('the build rejects unregistered place IDs', () => {
  const data = structuredClone(directory)
  // @ts-expect-error Exercise validation of invalid data at runtime.
  data.editions[0].placeIds = ['unregistered']
  assert.throws(() => validateCatalog(data), /Unregistered location/)
})
