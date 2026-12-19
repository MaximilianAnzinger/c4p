import { HostLocation } from './ConferenceMap'
import { VenueRatings } from './VenueRatings'
import { useNow } from './Clock'
import { useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  MapPin,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import {
  callPath,
  callStatus,
  calls,
  editionPath,
  editions,
  venuePath,
  venues,
} from './catalog'

function editionsFor(venueId: string) {
  return editions
    .filter((edition) => edition.venue === venueId)
    .sort((a, b) => b.year - a.year)
}

function ConferenceNotFound() {
  return (
    <section className="directory">
      <title>Page not found · C4P</title>
      <h1>Page not found</h1>
      <Link to="/conferences/" className="back">
        <ArrowLeft /> All conferences
      </Link>
    </section>
  )
}

export function ConferenceDirectory() {
  const [query, setQuery] = useState('')
  const search = query.trim().toLowerCase()
  const matching = venues
    .filter((venue) =>
      `${venue.name} ${venue.acronym}`.toLowerCase().includes(search),
    )
    .sort((a, b) => a.acronym.localeCompare(b.acronym, 'en'))

  return (
    <section className="directory conference-page">
      <title>Conferences · C4P</title>
      <header className="detail-heading">
        <h1>Conferences</h1>
      </header>
      <label className="conference-filter">
        <span>Find a conference</span>
        <input
          type="search"
          placeholder="Name or acronym"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      {matching.length ? (
        <ul className="catalog-list">
          {matching.map((venue) => {
            const latest = editionsFor(venue.id)[0]
            return (
              <li className="catalog-item" key={venue.id}>
                <Link className="catalog-link" to={venuePath(venue)}>
                  <strong className="catalog-name">{venue.acronym}</strong>
                  <span>{venue.name}</span>
                </Link>
                {latest && (
                  <Link
                    className="edition-meta"
                    to={editionPath(latest)}
                    aria-label={`Latest edition: ${venue.acronym} ${latest.year}`}
                  >
                    Latest edition · {latest.year}{' '}
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <p role="status">No conferences match this search.</p>
      )}
    </section>
  )
}

export function VenuePage() {
  const { venueId } = useParams()
  const venue = venues.find((item) => item.id === venueId)
  if (!venue) return <ConferenceNotFound />
  const available = editionsFor(venue.id)

  return (
    <section className="conference-page">
      <title>{`${venue.acronym} editions · C4P`}</title>
      <Link className="back" to="/conferences/">
        <ArrowLeft /> All conferences
      </Link>
      <header className="detail-heading">
        <h1>{venue.acronym}</h1>
        <p className="full-name">{venue.name}</p>
      </header>
      <VenueRatings venue={venue} />
      <div className="section-heading">
        <h2>Editions</h2>
      </div>
      {available.length ? (
        <ul className="catalog-list">
          {available.map((edition) => (
            <li className="catalog-item" key={edition.id}>
              <Link className="catalog-link" to={editionPath(edition)}>
                <strong className="catalog-name">
                  {venue.acronym} {edition.year}
                </strong>
                <span>
                  {edition.eventDates} · {edition.location}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No editions listed yet.</p>
      )}
    </section>
  )
}

export function EditionPage() {
  const now = useNow()
  const { venueId, editionId } = useParams()
  const venue = venues.find((item) => item.id === venueId)
  const edition = editions.find(
    (item) => item.id === editionId && item.venue === venueId,
  )
  if (!venue || !edition) return <ConferenceNotFound />
  const tracks = calls.filter((call) => call.edition === edition.id)
  const previous = editionsFor(venue.id).find(
    (item) => item.year < edition.year,
  )
  const name = `${venue.acronym} ${edition.year}`

  return (
    <section className="conference-page">
      <title>{`${name} · C4P`}</title>
      <Link className="back" to={venuePath(venue)}>
        <ArrowLeft /> All {venue.acronym} editions
      </Link>
      <header className="detail-heading">
        <h1>{name}</h1>
        <p className="full-name">{venue.name}</p>
        <div className="row-meta">
          <span>
            <MapPin aria-hidden="true" />
            {edition.location}
          </span>
          <span>
            <CalendarDays aria-hidden="true" />
            {edition.eventDates}
          </span>
          <span>{edition.format}</span>
          <a className="edition-meta" href={edition.url}>
            Conference website <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </header>
      <div className="detail-grid edition-overview">
        <div>
          <VenueRatings venue={venue} />
          <div className="section-heading">
            <h2>Submission tracks</h2>
          </div>
          {edition.submissionNote && (
            <p className="source-note">
              {edition.submissionNote}{' '}
              {previous && (
                <Link to={editionPath(previous)}>
                  Browse {venue.acronym} {previous.year} calls
                </Link>
              )}
            </p>
          )}
          {tracks.length ? (
            <ul className="catalog-list">
              {tracks.map((call) => (
                <li className="catalog-item" key={call.id}>
                  <Link className="catalog-link" to={callPath(call)}>
                    <strong className="catalog-name">{call.title}</strong>
                    <span>{call.type}</span>
                  </Link>
                  <span className="call-status">{callStatus(call, now)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No manuscript calls listed yet.</p>
          )}
        </div>
        <HostLocation edition={edition} />
      </div>
    </section>
  )
}
