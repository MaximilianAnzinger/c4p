import { Link } from 'react-router-dom'
import { context, editionPath } from './catalog'
import type { Call, Rating, Venue } from './catalog'
import { canShowCallGrade } from './ratings'

function RatingSource({ rating }: { rating: Rating }) {
  return (
    <a className="rating-link" href={rating.url}>
      {rating.system} · {rating.value} ({rating.round})
    </a>
  )
}

export function VenueRatings({ venue }: { venue: Venue }) {
  const ratings = venue.ratings ?? []
  return (
    <section id="ratings" className="panel venue-ratings">
      <h2>{venue.acronym} venue ratings</h2>
      {ratings.length ? (
        <ul className="rating-list">
          {ratings.map((rating) => (
            <li key={rating.system + '/' + rating.round}>
              <RatingSource rating={rating} />
            </li>
          ))}
        </ul>
      ) : (
        <p>No sourced venue ratings recorded.</p>
      )}
      {ratings.some((rating) => /^(?:I?CORE)$/i.test(rating.system)) && (
        <p className="source-note">
          ICORE assesses full-length, peer-reviewed research papers at the
          listed conference.{' '}
          <a
            className="rating-link"
            href="https://drive.google.com/file/d/1P0dvw7DIo14z9om2OvSI1U_uFScx8eiQ/view"
          >
            Reporting guidance
          </a>
        </p>
      )}
      {ratings.some((rating) => rating.system === 'CCF') && (
        <p className="source-note">
          CCF’s recommendation covers full or regular papers at the listed
          conference.{' '}
          <a
            className="rating-link"
            href="https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml"
          >
            CCF selection guidance
          </a>
        </p>
      )}
    </section>
  )
}

export function CallRatings({
  call,
  compact = false,
}: {
  call: Call
  compact?: boolean
}) {
  const { venue, edition } = context(call)
  const ratings = venue.ratings ?? []
  if (!ratings.length && compact) return null

  const direct = ratings.filter((rating) => canShowCallGrade(call, rating))
  const venueLabel = call.workshop ? 'Host venue' : 'Venue'
  const contents = (
    <>
      {direct.length > 0 && (
        <div className="rating-values">
          <span>
            {venueLabel} · {venue.acronym}
          </span>
          {direct.map((rating) => (
            <RatingSource
              key={rating.system + '/' + rating.round}
              rating={rating}
            />
          ))}
        </div>
      )}
      {direct.length < ratings.length && (
        <Link className="rating-link" to={editionPath(edition) + '#ratings'}>
          {call.workshop ? 'Host venue ratings' : 'Conference ratings'} ·{' '}
          {venue.acronym}
        </Link>
      )}
      {!ratings.length && (
        <p>No sourced ratings recorded for {venue.acronym}.</p>
      )}
    </>
  )
  if (compact)
    return <div className="call-ratings compact-ratings">{contents}</div>
  return (
    <section className="panel call-ratings">
      <h2>Venue ratings</h2>
      {contents}
    </section>
  )
}
