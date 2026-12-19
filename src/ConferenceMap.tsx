import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import type { Edition } from './catalog'
import { placesFor } from './locations'
import { locationKeys, matchesLocation } from './search'
import type { Host } from './mapLayout'
import { Atlas, type SelectPlace } from './Atlas'

function cityHosts(editions: Edition[]) {
  const hosts: Host[] = []
  for (const edition of editions) {
    for (const place of placesFor(edition)) {
      const { city, lat, lon } = place
      if (city && lat != null && lon != null)
        hosts.push({ ...place, city, lat, lon, id: edition.id })
    }
  }
  return hosts
}

export function ConferenceMap({
  editions,
  onSelect,
}: {
  editions: Edition[]
  onSelect: SelectPlace
}) {
  const [params] = useSearchParams()
  const selected = useMemo(
    () => locationKeys.filter((key) => params.get(key)),
    [params],
  )
  const hosts = cityHosts(editions).filter((place) =>
    matchesLocation(place, params),
  )
  const count = new Set(hosts.map((p) => p.id)).size
  return (
    <section className="conference-map" aria-label="Conference map">
      {count > 0 && (
        <Atlas hosts={hosts} onSelect={onSelect} selected={selected} />
      )}
      <div className="map-caption">
        <strong>
          {count} {count === 1 ? 'edition' : 'editions'} mapped
        </strong>
        {count > 0 && (
          <span>Select a marker or highlighted country to filter calls.</span>
        )}
        {editions.length > count && (
          <span>
            {editions.length - count} listed without a confirmed city.
          </span>
        )}
      </div>
    </section>
  )
}

export function HostLocation({ edition }: { edition: Edition }) {
  const hosts = cityHosts([edition])
  if (!hosts.length) return null
  return (
    <section className="panel host-location">
      <div className="panel-title">
        <MapPin aria-hidden="true" />
        <h2>Host location</h2>
      </div>
      <Atlas hosts={hosts} />
      <p>{edition.location}</p>
      <small>{[...new Set(hosts.map((p) => p.region))].join(' · ')}</small>
      {[...new Set(hosts.map((p) => p.country))].map(
        (country) =>
          country && (
            <Link
              className="rating-link"
              key={country}
              to={'/search/?view=map&country=' + encodeURIComponent(country)}
            >
              Explore calls in {country}{' '}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ),
      )}
    </section>
  )
}
