import type { Place } from './locations.ts'

export type Host = Place & {
  id: string
  city: string
  lat: number
  lon: number
}

type Marker = { x: number; y: number; hosts: Host[] }

// Keep neighboring continents separately selectable even on narrow screens.
function separate(markers: Marker[], width: number, height: number) {
  const placed: Marker[] = []
  for (const marker of markers) {
    search: for (let radius = 0; radius <= 72; radius += 3) {
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8
        const x = marker.x + radius * Math.cos(angle)
        const y = marker.y + radius * Math.sin(angle)
        if (x < 17 || x > width - 17 || y < 17 || y > height - 17) continue
        if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < 35)) continue
        marker.x = x
        marker.y = y
        break search
      }
    }
    placed.push(marker)
  }
}

export function mapLayout(hosts: Host[], width: number, height: number) {
  const longitudes = hosts.map((p) => p.lon)
  const latitudes = hosts.map((p) => p.lat)
  const west = Math.min(...longitudes)
  const east = Math.max(...longitudes)
  const south = Math.min(...latitudes)
  const north = Math.max(...latitudes)
  const world = !hosts.length || east - west > 240
  const lat = world ? 13 : (north + south) / 2
  const lon = world ? 0 : (east + west) / 2
  // Equirectangular projection with local scale at the center latitude.
  const aspect = Math.cos((lat * Math.PI) / 180)
  const scale = world
    ? Math.min((width - 28) / (360 * aspect), height / 145)
    : Math.min(
        (width - 64) / (Math.max(28, east - west) * aspect),
        (height - 64) / Math.max(14, north - south),
      )
  const left = width / 2 - lon * scale * aspect
  const top = height / 2 + lat * scale
  const markers: Marker[] = []
  const ordered = hosts.toSorted(
    (a, b) => a.lon - b.lon || a.lat - b.lat || a.id.localeCompare(b.id, 'en'),
  )
  // Give each city one vote in the center, regardless of its edition count.
  const cities = new Map<string, Host[]>()
  for (const host of ordered) {
    const key = host.country + '/' + host.city
    const city = cities.get(key)
    if (city) city.push(host)
    else cities.set(key, [host])
  }
  for (const members of cities.values()) {
    const host = members[0]
    let x = left + host.lon * scale * aspect
    let y = top - host.lat * scale
    let weight = 1
    // A shifted center can collide with another cluster. Merge until clear.
    for (;;) {
      const index = markers.findIndex(
        (m) =>
          m.hosts[0].continent === host.continent &&
          Math.hypot(m.x - x, m.y - y) < 38,
      )
      if (index < 0) break
      const [near] = markers.splice(index, 1)
      const n = new Set(near.hosts.map((h) => h.city)).size
      weight += n
      x += ((near.x - x) * n) / weight
      y += ((near.y - y) * n) / weight
      members.push(...near.hosts)
    }
    markers.push({ x, y, hosts: members })
  }
  if (width && height) separate(markers, width, height)
  // The country geometry is stored in tenths of a degree, north up.
  return {
    markers,
    transform: `translate(${left} ${top}) scale(${(scale * aspect) / 10} ${scale / 10})`,
  }
}
