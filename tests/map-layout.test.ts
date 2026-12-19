import assert from 'node:assert/strict'
import test from 'node:test'
import { editions } from '../src/catalog.ts'
import { placesFor } from '../src/locations.ts'
import { mapLayout, type Host } from '../src/mapLayout.ts'

const hosts = editions
  .flatMap((edition) =>
    placesFor(edition).map((place) => ({ ...place, id: edition.id })),
  )
  .filter((p): p is Host => !!p.city && p.lat != null && p.lon != null)

test('world and regional markers stay visible, distinct and account for every host', () => {
  for (const [width, height] of [
    [282, 210],
    [1120, 460],
  ]) {
    for (const region of [
      hosts,
      ...Object.values(Object.groupBy(hosts, (p) => p.continent)),
    ]) {
      const { markers } = mapLayout(region!, width, height)
      assert.deepEqual(
        new Set(markers.flatMap((m) => m.hosts)),
        new Set(region),
      )
      for (const [i, { x, y }] of markers.entries()) {
        assert.equal(new Set(markers[i].hosts.map((h) => h.continent)).size, 1)
        assert.ok(x >= 17 && x <= width - 17)
        assert.ok(y >= 17 && y <= height - 17)
        for (const other of markers.slice(i + 1))
          assert.ok(Math.hypot(x - other.x, y - other.y) >= 33)
      }
    }
  }
})

test('co-located editions share one centered marker', () => {
  const dublin = hosts.filter((p) => p.city === 'Dublin')
  assert.ok(dublin.length > 1)
  const { markers } = mapLayout(dublin, 400, 200)
  assert.equal(markers.length, 1)
  assert.equal(markers[0].x, 200)
  assert.equal(markers[0].y, 100)
  assert.deepEqual(new Set(markers[0].hosts), new Set(dublin))
})

test('deadline ordering cannot move a marker or group Singapore with Australia', () => {
  const layout = (items: Host[]) => mapLayout(items, 282, 210).markers
  const markers = layout(hosts)
  assert.deepEqual(layout([...hosts].reverse()), markers)
  const singapore = markers.find((m) =>
    m.hosts.some((h) => h.city === 'Singapore'),
  )!
  assert.ok(singapore.hosts.every((h) => h.continent === 'Asia'))
})

test('a cluster centers on its cities even when one has more editions', () => {
  const pair = hosts.filter((h) => h.city === 'Dublin' || h.city === 'Glasgow')
  const { markers } = mapLayout(pair, 200, 150)
  assert.equal(markers.length, 1)
  assert.ok(Math.abs(markers[0].x - 100) < 0.001)
  assert.ok(Math.abs(markers[0].y - 75) < 0.001)
})
