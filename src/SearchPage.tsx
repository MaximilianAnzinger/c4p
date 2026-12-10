import { useState } from 'react'
import { Check, Link2, Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { CallRow } from './CallRow'
import { calls, venues } from './catalog'
import { ratingKey, ratingOptions } from './ratings'
import { useNow } from './Clock'
import { searchCalls, validRange } from './search'

const topics = [...new Set(calls.flatMap((call) => call.topics))].sort()
const types = [...new Set(calls.map((call) => call.type))].sort()

const systems = ratingOptions(venues)
const listedRatings = new Set(
  systems.flatMap(({ system, values }) =>
    values.map((value) => ratingKey({ system, value })),
  ),
)

export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [copied, setCopied] = useState('')
  const [manualLink, setManualLink] = useState('')
  const results = searchCalls(params, useNow())
  const query = params.toString()
  const selectedRatings = params.getAll('rating')
  function apply(next: URLSearchParams) {
    setParams(next, { replace: true, preventScrollReset: true })
    setCopied('')
    setManualLink('')
  }
  function toggleRating(key: string, checked: boolean) {
    const next = new URLSearchParams(params)
    if (checked) next.append('rating', key)
    else next.delete('rating', key)
    apply(next)
  }
  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    apply(next)
  }
  function clear() {
    apply(new URLSearchParams())
  }
  async function share() {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setCopied(url)
    } catch {
      setManualLink(url)
    }
  }
  const rangeOK = validRange(params)
  return (
    <section className="search-page">
      <title>Search calls · C4P</title>
      <div className="search-heading">
        <h1>Search calls</h1>
        <button className="button secondary" onClick={share}>
          {copied ? <Check size={16} /> : <Link2 size={16} />}{' '}
          <span aria-live="polite">
            {copied ? 'Link copied' : 'Copy search link'}
          </span>
        </button>
      </div>
      {manualLink && (
        <label className="field share-field">
          Select and copy this search link
          <input
            readOnly
            value={manualLink}
            onFocus={(e) => e.currentTarget.select()}
          />
        </label>
      )}
      <label className="query-input">
        <Search aria-hidden="true" size={20} />
        <span className="sr-only">Search by keyword</span>
        <input
          type="search"
          placeholder="Conference, track, or keyword"
          value={params.get('q') ?? ''}
          onChange={(event) => update('q', event.target.value)}
        />
      </label>
      <div className="search-layout">
        <aside className="filter-panel" aria-label="Search filters">
          <div className="filter-heading">
            <h2>
              <SlidersHorizontal size={17} />
              Filters
            </h2>
            {query && (
              <button className="text-button" onClick={clear}>
                Clear all
              </button>
            )}
          </div>
          {[
            {
              key: 'topic',
              label: 'Research topic',
              options: topics,
              all: 'All topics',
            },
            {
              key: 'type',
              label: 'Contribution type',
              options: types,
              all: 'All types',
            },
          ].map(({ key, label, options, all }) => {
            const value = params.get(key) ?? ''
            return (
              <label key={key} className="field">
                {label}
                <select
                  value={value}
                  onChange={(e) => update(key, e.target.value)}
                >
                  <option value="">{all}</option>
                  {value && !options.includes(value) && (
                    <option value={value}>{value} (unavailable)</option>
                  )}
                  {options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            )
          })}
          <fieldset className="date-range">
            <legend>Submission deadline</legend>
            <div className="date-inputs">
              {(['from', 'to'] as const).map((key) => (
                <label key={key} className="field">
                  {key === 'from' ? 'From' : 'Through'}
                  <input
                    type="date"
                    value={params.get(key) ?? ''}
                    onChange={(e) => update(key, e.target.value)}
                    aria-invalid={!rangeOK}
                    aria-describedby={!rangeOK ? 'range-error' : undefined}
                  />
                </label>
              ))}
            </div>
            {!rangeOK && (
              <p id="range-error" role="alert">
                Enter a valid date range with the start on or before the end.
              </p>
            )}
          </fieldset>
          <fieldset className="rating-filters">
            <legend>Venue rating</legend>
            {systems.map(({ system, values }) => (
              <fieldset className="rating-system" key={system}>
                <legend>{system}</legend>
                <div>
                  {values.map((value) => {
                    const key = ratingKey({ system, value })
                    return (
                      <label className="checkbox" key={key}>
                        <input
                          type="checkbox"
                          aria-label={system + ' · ' + value}
                          checked={selectedRatings.includes(key)}
                          onChange={(e) => toggleRating(key, e.target.checked)}
                        />
                        {value}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            ))}
            {selectedRatings
              .filter((key) => !listedRatings.has(key))
              .map((key) => (
                <label className="checkbox" key={key}>
                  <input
                    type="checkbox"
                    checked
                    onChange={() => toggleRating(key, false)}
                  />
                  {key} (unavailable)
                </label>
              ))}
          </fieldset>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={params.get('closed') === '1'}
              onChange={(e) => update('closed', e.target.checked ? '1' : '')}
            />
            Include closed calls
          </label>
        </aside>
        <div className="search-results">
          <div className="section-heading">
            <h2 aria-live="polite">
              {results.length}{' '}
              {results.length === 1 ? 'matching call' : 'matching calls'}
            </h2>
          </div>
          <div className="call-list">
            {results.map((call) => (
              <CallRow key={call.id} call={call} />
            ))}
            {!results.length && (
              <div className="empty">
                <p>No calls match these filters.</p>
                {query && (
                  <button className="text-button" onClick={clear}>
                    Reset search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
