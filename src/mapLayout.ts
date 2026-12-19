import type { Place } from './locations.ts'

export type Host = Place & {
  id: string
  city: string
  lat: number
  lon: number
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
  const markers: { x: number; y: number; hosts: Host[] }[] = []
  for (const host of hosts) {
    const x = left + host.lon * scale * aspect
    const y = top - host.lat * scale
    const near = markers.find((m) => Math.hypot(m.x - x, m.y - y) < 38)
    if (near) near.hosts.push(host)
    else markers.push({ x, y, hosts: [host] })
  }
  // The country geometry is stored in tenths of a degree, north up.
  return {
    markers,
    transform: `translate(${left} ${top}) scale(${(scale * aspect) / 10} ${scale / 10})`,
  }
}
