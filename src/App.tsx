import { correctionUrl, suggestCallUrl, repositoryUrl } from './contributions'
import { CallRatings } from './VenueRatings'
import {
  Search,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  FileText,
  Layers3,
  Plus,
  Flag,
  MapPin,
} from 'lucide-react'
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Clock, useNow } from './Clock'
import { deadlineState } from './deadlines'
import { KeyDates } from './KeyDates'
import { Badge } from './components/ui/badge'
import {
  calls,
  context,
  displayDate,
  editionPath,
  callStatus,
  formatEventDates,
} from './catalog'
import { ConferenceDirectory, VenuePage, EditionPage } from './ConferencePages'
import { CallRow } from './CallRow'
import { SearchPage } from './SearchPage'
import { CalendarPage } from './CalendarPage'

function Header() {
  return (
    <header className="topbar">
      <div className="shell bar-inner">
        <Link className="brand" to="/" aria-label="C4P home">
          <span className="brand-icon">
            <Layers3 size={21} />
          </span>
          C4P
        </Link>
        <nav aria-label="Primary">
          <NavLink to="/" end>
            Discover
          </NavLink>
          <NavLink to="/search/">Search</NavLink>
          <NavLink to="/conferences/">Conferences</NavLink>
          <NavLink to="/calendar/">Calendar</NavLink>
        </nav>
        <a className="button secondary nav-action" href={suggestCallUrl}>
          <Plus size={15} aria-hidden="true" />
          Suggest a call
        </a>
      </div>
    </header>
  )
}

function Home() {
  const now = useNow()
  const [selected, setSelected] = useState<'Open' | 'Announced' | 'Closed'>(
    'Open',
  )
  const rows = calls.map((call) => {
    const { status, instant } = deadlineState(call, now)
    return {
      call,
      instant,
      status: status === 'Open' || status === 'Closed' ? status : 'Announced',
    }
  })
  const listed = rows
    .filter((row) => row.status === selected)
    .sort((a, b) => {
      const delta = (a.instant ?? 0) - (b.instant ?? 0)
      return (
        (selected === 'Closed' ? -delta : delta) ||
        a.call.title.localeCompare(b.call.title)
      )
    })
  const tabs = [
    { status: 'Open', label: 'Upcoming' },
    { status: 'Announced', label: 'Announced' },
    { status: 'Closed', label: 'Closed' },
  ] as const
  return (
    <>
      <title>C4P · Calls for papers</title>
      <div className="hero">
        <div className="hero-copy">
          <h1>
            Calls for papers<span>.</span>
          </h1>
          <p>
            Find a conference for your research. Explore submission tracks,
            deadlines, and requirements.
          </p>
          <Link className="button light" to="/search/">
            Search calls <Search size={16} />
          </Link>
        </div>
      </div>
      <section id="directory" className="directory">
        <div className="section-heading">
          <h2>Call directory</h2>
          <div className="segments" role="group" aria-label="Call status">
            {tabs.map((tab) => (
              <button
                key={tab.status}
                type="button"
                aria-pressed={tab.status === selected}
                onClick={() => setSelected(tab.status)}
              >
                {tab.label}{' '}
                <span>
                  {rows.filter((row) => row.status === tab.status).length}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="call-list">
          {!listed.length && (
            <p className="empty">
              No{' '}
              {selected === 'Open'
                ? 'upcoming'
                : selected === 'Closed'
                  ? 'closed'
                  : 'announced'}{' '}
              calls are currently listed.
            </p>
          )}
          {listed.map(({ call }) => (
            <CallRow key={call.id} call={call} />
          ))}
        </div>
      </section>
    </>
  )
}

function CallPage() {
  const now = useNow()
  const { state } = useLocation()
  const fromSearch =
    typeof state?.search === 'string' &&
    (state.search === '' || state.search.startsWith('?'))
  const { id } = useParams()
  const call = calls.find((c) => c.id === id)
  if (!call) return <Missing />
  const { edition, venue, name } = context(call)
  return (
    <>
      <title>{`${call.title} · ${name} · C4P`}</title>
      <Link className="back" to={fromSearch ? '/search/' + state.search : '/'}>
        <ArrowLeft /> {fromSearch ? 'Search results' : 'Call directory'}
      </Link>
      <div className="detail-heading">
        <Link className="venue-name host-link" to={editionPath(edition)}>
          {call.workshop ? 'Hosted by ' : ''}
          {name} <ChevronRight size={13} />
        </Link>
        <h1>{call.title}</h1>
        <p className="full-name">{venue.name}</p>
        <div className="row-meta">
          <span>
            <MapPin />
            {edition.location}
          </span>
          <span>
            <CalendarDays />
            {formatEventDates(call.eventDates ?? edition.eventDates)}
          </span>
          <span>{call.attendance ?? edition.format}</span>
          <strong className="status">{callStatus(call, now)}</strong>
        </div>
      </div>
      <div className="detail-grid">
        <div>
          <section className="panel">
            <div className="panel-title">
              <BookOpen />
              <h2>Scope and eligibility</h2>
            </div>
            <p>{call.summary}</p>
            <div className="topics">
              {call.topics.map((t) => (
                <Badge key={t} className="tag">
                  {t}
                </Badge>
              ))}
            </div>
          </section>
          <CallRatings call={call} />
          <section className="panel">
            <div className="panel-title">
              <FileText />
              <h2>Manuscript requirements</h2>
            </div>
            <dl>
              {Object.entries({
                Contribution: call.type,
                Length: call.length,
                Format: call.format,
                Review: call.review,
              }).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v ?? 'Not published'}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <aside>
          <section className="panel">
            <div className="panel-title">
              <CalendarDays />
              <h2>Key dates</h2>
            </div>
            <KeyDates call={call} />
            <a className="button primary wide" href={call.cfp}>
              Official call for papers <ArrowUpRight size={16} />
            </a>
            {call.submit && (
              <a className="source-link" href={call.submit}>
                Submission portal <ArrowUpRight size={14} />
              </a>
            )}
          </section>
          <div className="source-note">
            Verified {displayDate(call.checked)}
            {call.dateSource && (
              <>
                {' '}
                · <a href={call.dateSource}>Official dates</a>
              </>
            )}
          </div>
          <a className="report-link" href={correctionUrl(call)}>
            <Flag size={14} aria-hidden="true" />
            Report a correction <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </aside>
      </div>
    </>
  )
}

function Missing() {
  return (
    <section className="directory">
      <title>Page not found · C4P</title>
      <h1>Page not found</h1>
      <Link className="back" to="/">
        Return to the directory <ArrowRight />
      </Link>
    </section>
  )
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <Clock>
        <main id="main" className="shell">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calls/:id/" element={<CallPage />} />
            <Route path="/search/" element={<SearchPage />} />
            <Route path="/calendar/" element={<CalendarPage />} />
            <Route path="/conferences/" element={<ConferenceDirectory />} />
            <Route path="/conferences/:venueId/" element={<VenuePage />} />
            <Route
              path="/conferences/:venueId/:editionId/"
              element={<EditionPage />}
            />
            <Route path="*" element={<Missing />} />
          </Routes>
        </main>
      </Clock>
      <footer>
        <div className="shell">
          <span>
            <Layers3 size={15} /> C4P
          </span>
          <a href={repositoryUrl}>
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </>
  )
}
