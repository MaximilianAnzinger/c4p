import type { Rating, Venue } from './catalog'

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
