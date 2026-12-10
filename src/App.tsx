import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  FileText,
  Layers3,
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
import { useEffect } from 'react'
import { Badge } from './components/ui/badge'
import {
  callPath,
  calls,
  context,
  displayDate,
  editionPath,
  callStatus,
} from './catalog'
import { ConferenceDirectory, VenuePage, EditionPage } from './ConferencePages'
import type { Call } from './catalog'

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
          <NavLink to="/conferences/">Conferences</NavLink>
        </nav>
      </div>
    </header>
  )
}

function Home() {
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
          <a className="button light" href="#directory">
            Browse calls <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <section id="directory" className="directory">
        <div className="section-heading">
          <h2>Call directory</h2>
        </div>
        <div className="call-list">
          {calls.map((call) => (
            <CallRow key={call.id} call={call} />
          ))}
        </div>
      </section>
    </>
  )
}

export function CallRow({ call }: { call: Call }) {
  const { edition, name } = context(call)
  const milestone = call.milestones.find((m) => m.kind === 'required')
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
          <Link to={callPath(call)}>{call.title}</Link>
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
      </div>
      <div className="row-deadline">
        <small>
          {callStatus(call) === 'Closed'
            ? 'Closed'
            : (milestone?.label ?? 'Submission deadline')}
        </small>
        <strong>
          {milestone ? displayDate(milestone.date) : 'To be announced'}
        </strong>
      </div>
      <ChevronRight className="row-arrow" size={18} aria-hidden="true" />
    </article>
  )
}

function CallPage() {
  const { id } = useParams()
  const call = calls.find((c) => c.id === id)
  if (!call) return <Missing />
  const { edition, venue, name } = context(call)
  return (
    <>
      <title>{`${call.title} · ${name} · C4P`}</title>
      <Link className="back" to="/">
        <ArrowLeft /> Call directory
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
            {call.eventDates ?? edition.eventDates}
          </span>
          <span>{call.attendance ?? edition.format}</span>
          <strong className="status">{callStatus(call)}</strong>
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
            {call.milestones.length ? (
              <ul className="dates">
                {call.milestones.map((m) => (
                  <li key={m.label}>
                    <span>{m.label}</span>
                    <strong>
                      {displayDate(m.date)}
                      {m.date.includes('T') &&
                        ' · ' +
                          m.date.slice(11, 16) +
                          ' ' +
                          (m.zone ?? m.date.slice(19))}
                    </strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Deadline to be announced</p>
            )}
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
  const { pathname } = useLocation()
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main" className="shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calls/:id/" element={<CallPage />} />
          <Route path="/conferences/" element={<ConferenceDirectory />} />
          <Route path="/conferences/:venueId/" element={<VenuePage />} />
          <Route
            path="/conferences/:venueId/:editionId/"
            element={<EditionPage />}
          />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <footer>
        <div className="shell">
          <span>
            <Layers3 size={15} /> C4P
          </span>
          <a href="https://github.com/MaximilianAnzinger/c4p">
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </>
  )
}
