import { correctionUrl, suggestCallUrl, repositoryUrl } from './contributions'
import { CallRankings, CallTitle, CallTopics, trackTitle } from './CallParts'
import {
  Search,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  FileText,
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
import { directorySchedule, type DirectoryTab } from './directorySchedule'
import { KeyDates } from './KeyDates'
import { calls, context, displayDate, editionPath, callStatus } from './catalog'
import { ConferenceDirectory, VenuePage, EditionPage } from './ConferencePages'
import { DateRail } from './DateRail'
import { SearchPage } from './SearchPage'

const paperfoldLogo = `${import.meta.env.BASE_URL}paperfold.svg`

function Header() {
  return (
    <header className="topbar">
      <div className="shell bar-inner">
        <Link className="brand" to="/" aria-label="C4P home">
          <img src={paperfoldLogo} width={87} height={32} alt="" />
        </Link>
        <nav aria-label="Primary">
          <NavLink to="/" end>
            Discover
          </NavLink>
          <NavLink to="/search/">Search</NavLink>
          <NavLink to="/conferences/">Conferences</NavLink>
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
  const [selected, setSelected] = useState<DirectoryTab>('Open')
  const { counts, groups } = directorySchedule(calls, selected, now)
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
                <span>{counts[tab.status]}</span>
              </button>
            ))}
          </div>
        </div>
        {groups.length ? (
          <DateRail groups={groups} />
        ) : (
          <p className="call-list empty">
            No{' '}
            {selected === 'Open'
              ? 'upcoming'
              : selected === 'Closed'
                ? 'closed'
                : 'announced'}{' '}
            calls are currently listed.
          </p>
        )}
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
  const status = callStatus(call, now)
  return (
    <>
      <title>{`${name} ${trackTitle(call.title)} · C4P`}</title>
      <Link className="back" to={fromSearch ? '/search/' + state.search : '/'}>
        <ArrowLeft /> {fromSearch ? 'Search results' : 'Call directory'}
      </Link>
      <header className="detail-heading">
        <CallTitle call={call} detail />
        <p className="full-name">
          <Link className="host-link" to={editionPath(edition)}>
            {call.workshop ? 'Hosted by ' : ''}
            {venue.name}
            <ChevronRight size={14} aria-hidden="true" />
          </Link>
        </p>
        <div className="row-meta">
          <span>
            <MapPin aria-hidden="true" />
            {edition.location}
          </span>
          <span>
            <CalendarDays aria-hidden="true" />
            {call.eventDates ?? edition.eventDates}
          </span>
          <span>{call.attendance ?? edition.format}</span>
          <strong className="status">{status}</strong>
        </div>
        <CallRankings call={call} showUnrated />
      </header>
      <div className="detail-grid">
        <div>
          <section className="panel">
            <div className="panel-title">
              <BookOpen />
              <h2>Scope and eligibility</h2>
            </div>
            <p>{call.summary}</p>
            <CallTopics call={call} />
          </section>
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
                  <dd>{v ?? 'See official call'}</dd>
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
            <KeyDates call={call} closed={status === 'Closed'} />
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
            Sources checked {displayDate(call.checked)}
            {call.dateSource && (
              <>
                {' '}
                · <a href={call.dateSource}>Date source</a>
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
          <img src={paperfoldLogo} width={60} height={22} alt="C4P" />
          <a href={repositoryUrl}>
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </>
  )
}
