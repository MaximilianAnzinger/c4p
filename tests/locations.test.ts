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

function places(location: string) {
  return placesFor({ ...editions[0], location })
}

test('map locations preserve multiple hosts and normalize aliases', () => {
  assert.deepEqual(
    places('Kyoto, Japan and Hengqin, China').map((p) => p.country),
    ['Japan', 'China'],
  )
  assert.deepEqual(places('Montréal, Canada'), places('Montreal, Canada'))
  assert.equal(places('Philadelphia, USA')[0].country, 'United States')
  assert.equal(places('Online and Daegu, South Korea')[0].city, 'Daegu')
})

test('incomplete announcements and online events have no invented pins', () => {
  assert.deepEqual(places('Europe (city to be announced)'), [{ continent: 'Europe' }])
  assert.equal(places('California, United States')[0].lat, undefined)
  assert.deepEqual(places('Host to be announced'), [])
  assert.deepEqual(places('Online'), [])
})

test('the build rejects unregistered location labels', () => {
  const data = structuredClone(directory)
  data.editions[0].location = 'Unregistered city'
  assert.throws(() => validateCatalog(data), /Unregistered location/)
})
