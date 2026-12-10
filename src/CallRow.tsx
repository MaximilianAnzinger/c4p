import { CallRatings } from './VenueRatings'
import { CalendarDays, ChevronRight, MapPin } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Badge } from './components/ui/badge'
import { callPath, context, displayDate } from './catalog'
import type { Call } from './catalog'
import { deadlineState } from './deadlines'
import { useNow } from './Clock'

export function CallRow({ call }: { call: Call }) {
  const { pathname, search } = useLocation()
  const fromSearch = pathname.replace(/\/$/, '') === '/search'
  const { edition, name } = context(call)
  const { milestone, status, round } = deadlineState(call, useNow())
  const undatedLabel = call.rollingPresentationThrough
    ? status === 'Closed'
      ? 'Presentation opportunity ended'
      : 'Rolling submissions'
    : 'To be announced'
  return (
    <article className="call-row">
      <div className="date-tile" aria-hidden="true">
        {milestone ? (
          <>
            <small>
              {new Date(
                milestone.date.slice(0, 10) + 'T00:00:00Z',
              ).toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })}
            </small>
            <strong>{Number(milestone.date.slice(8, 10))}</strong>
          </>
        ) : (
          <CalendarDays />
        )}
      </div>
      <div className="call-identity">
        <span className="venue-name">{name}</span>
        <h3>
          <Link to={callPath(call)} state={fromSearch ? { search } : undefined}>
            {call.title}
          </Link>
        </h3>
        <div className="row-meta">
          <span>
            <MapPin />
            {edition.location}
          </span>
          <span>{call.type}</span>
        </div>
        <div className="topics">
          {call.topics.map((topic) => (
            <Badge key={topic} className="tag">
              {topic}
            </Badge>
          ))}
        </div>
        <CallRatings call={call} compact />
      </div>
      <div className="row-deadline">
        <small>
          {status === 'Opens later' && 'Opens later · '}
          {status === 'Closed'
            ? 'Closed'
            : (round ? round + ' · ' : '') +
              (call.rollingPresentationThrough
                ? 'Submission schedule'
                : (milestone?.label ?? 'Submission deadline'))}
        </small>
        <strong>
          {milestone ? displayDate(milestone.date) : undatedLabel}
        </strong>
      </div>
      <ChevronRight className="row-arrow" size={18} aria-hidden="true" />
    </article>
  )
}
