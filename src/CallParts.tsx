import { MapPin } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { callPath, context, editionPath, type Call } from './catalog'
import { useNow } from './Clock'
import { deadlineState, deadlineSummary } from './deadlines'
import { canShowCallGrade } from './ratings'
import './call-parts.css'

const connectingWords = new Set([
  'a',
  'an',
  'and',
  'at',
  'for',
  'in',
  'of',
  'on',
  'or',
  'the',
  'to',
  'with',
])

export function trackTitle(title: string) {
  return title
    .split(' ')
    .map((word) =>
      connectingWords.has(word)
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ')
}

export function CallTitle({
  call,
  detail = false,
}: {
  call: Call
  detail?: boolean
}) {
  const { pathname, search } = useLocation()
  const name = (
    <>
      <span>{context(call).name}</span> {trackTitle(call.title)}
    </>
  )
  if (detail) return <h1 className="call-title">{name}</h1>
  return (
    <h3 className="call-title" id={'title-' + call.id}>
      <Link
        to={callPath(call)}
        state={pathname.startsWith('/search') ? { search } : undefined}
      >
        {name}
      </Link>
    </h3>
  )
}

export function CallMeta({ call }: { call: Call }) {
  return (
    <p className="call-meta">
      <span>
        <MapPin size={14} aria-hidden="true" />
        {context(call).edition.location}
      </span>
      <span>{call.type}</span>
    </p>
  )
}

export function CallTopics({ call }: { call: Call }) {
  return (
    <div className="call-topics">
      {call.topics.map((topic) => (
        <span key={topic}>{topic}</span>
      ))}
    </div>
  )
}

export function CallRankings({
  call,
  showUnrated = false,
}: {
  call: Call
  showUnrated?: boolean
}) {
  const { venue, edition } = context(call)
  if (!venue.ratings?.length)
    return showUnrated ? (
      <p className="call-rating-empty">
        No sourced ratings recorded for {venue.acronym}.
      </p>
    ) : null
  const hostOnly =
    call.workshop || venue.ratings.some((r) => !canShowCallGrade(call, r))
  return (
    <div
      className="call-rankings"
      role="group"
      aria-label={`${venue.acronym} conference ratings`}
    >
      <Link
        className="call-rating-owner"
        to={editionPath(edition) + '#ratings'}
      >
        {hostOnly ? 'Host conference' : 'Conference'} · {venue.acronym}
      </Link>
      {venue.ratings.map(({ system, value, round, url }) => (
        <a
          className="call-grade"
          href={url}
          key={system}
          aria-label={`${venue.acronym}, ${system} ${value} (${round}), ranking source`}
        >
          {system} <b>{value}</b> <span>({round})</span>
        </a>
      ))}
    </div>
  )
}

export function CallDeadline({ call }: { call: Call }) {
  const { label, date } = deadlineSummary(call, deadlineState(call, useNow()))
  return (
    <span className="call-deadline">
      <span className="call-date-label">{label}</span>
      <strong>{date}</strong>
    </span>
  )
}
