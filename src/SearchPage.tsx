import { useState } from 'react'
import { Check, Link2, Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { ComparisonRows } from './ComparisonRows'
import { venues } from './catalog'
import { FilterChoice, SearchFacets } from './SearchFacets'
import { ratingKey, ratingOptions } from './ratings'
import { useNow } from './Clock'
import { searchStatus, searchWithFacets, validRange } from './search'
import { topicGroups } from './topics'

const statuses = [
  ['active', 'All except closed'],
  ['open', 'Open now'],
  ['all', 'Include closed calls'],
] as const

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
  const { results, counts } = searchWithFacets(params, useNow())
  const status = searchStatus(params)
  const hasFilters = params.size > 0
  const selectedRatings = new Set(params.getAll('rating').filter(Boolean))
  function apply(next: URLSearchParams) {
    setParams(next, { replace: true, preventScrollReset: true })
    setCopied('')
    setManualLink('')
  }
  function toggle(key: string, value: string, checked: boolean) {
    const next = new URLSearchParams(params)
    if (checked) next.append(key, value)
    else next.delete(key, value)
    if (key === 'area') {
      const area = topicGroups.find((group) => group.id === value)
      for (const topic of area?.topics ?? []) next.delete('topic', topic)
    }
    apply(next)
  }
  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    apply(next)
  }
  function setStatus(value: typeof status) {
    const next = new URLSearchParams(params)
    next.delete('open')
    next.delete('closed')
    if (value === 'open') next.set('open', '1')
    if (value === 'all') next.set('closed', '1')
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
            {hasFilters && (
              <button className="text-button" onClick={clear}>
                Clear all
              </button>
            )}
          </div>
          <p className="filter-count-hint">
            Counts show how many calls match each option with your other filters
            applied.
          </p>
          <fieldset className="status-filters">
            <legend>Submission status</legend>
            {statuses.map(([value, label]) => (
              <FilterChoice
                key={value}
                label={label}
                count={counts.status.get(value)}
                type="radio"
                name="submission-status"
                checked={status === value}
                onChange={() => setStatus(value)}
              />
            ))}
          </fieldset>
          <SearchFacets params={params} counts={counts} toggle={toggle} />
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
                      <FilterChoice
                        key={key}
                        label={value}
                        aria-label={system + ' · ' + value}
                        count={counts.rating.get(key)}
                        checked={selectedRatings.has(key)}
                        onChange={(e) =>
                          toggle('rating', key, e.target.checked)
                        }
                      />
                    )
                  })}
                </div>
              </fieldset>
            ))}
            {[...selectedRatings]
              .filter((key) => !listedRatings.has(key))
              .map((key) => (
                <FilterChoice
                  key={key}
                  label={key + ' (unavailable)'}
                  count={0}
                  checked
                  onChange={() => toggle('rating', key, false)}
                />
              ))}
          </fieldset>
        </aside>
        <div className="search-results">
          <div className="section-heading">
            <h2 aria-live="polite">
              {results.length}{' '}
              {results.length === 1 ? 'matching call' : 'matching calls'}
            </h2>
          </div>
          {results.length ? (
            <ComparisonRows calls={results} />
          ) : (
            <div className="call-list empty">
              <p>No calls match these filters.</p>
              {hasFilters && (
                <button className="text-button" onClick={clear}>
                  Reset search
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
