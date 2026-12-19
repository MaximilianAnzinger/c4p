import { useState, type ComponentProps, type ReactNode } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { calls } from './catalog'
import { topicGroups } from './topics'
import type { FacetCounts } from './search'

const types = [...new Set(calls.map((call) => call.type))].sort()
const knownTopics = new Set(topicGroups.flatMap((group) => group.topics))
type TopicGroup = (typeof topicGroups)[number]
type Toggle = (key: string, value: string, checked: boolean) => void

export function FilterChoice({
  label,
  count = 0,
  ...input
}: ComponentProps<'input'> & { label: string; count: number | undefined }) {
  return (
    <label className="checkbox">
      <input
        type="checkbox"
        aria-label={label}
        aria-description={
          count + (count === 1 ? ' matching call' : ' matching calls')
        }
        {...input}
      />
      <span>{label}</span>
      <span className="filter-count" aria-hidden="true">
        {count}
      </span>
    </label>
  )
}

function Facet({
  title,
  selection,
  children,
}: {
  title: string
  selection: string[]
  children: ReactNode
}) {
  return (
    <details className="search-facet">
      <summary>
        <span>{title}</span>
        <ChevronDown size={16} aria-hidden="true" />
        {selection.length > 0 && (
          <span className="facet-selection">{selection.join(', ')}</span>
        )}
      </summary>
      <fieldset className="facet-options">
        <legend className="sr-only">{title}</legend>
        {children}
      </fieldset>
    </details>
  )
}

function TopicBranch({
  group,
  selected,
  topics,
  covered,
  counts,
  toggle,
}: {
  group: TopicGroup
  selected: boolean
  topics: Set<string>
  covered: Set<string>
  counts: FacetCounts
  toggle: Toggle
}) {
  const [expanded, setExpanded] = useState(() =>
    group.topics.some((topic) => topics.has(topic)),
  )
  const includesTopic = (topic: string) =>
    topics.has(topic) || covered.has(topic)
  const checked = group.topics.every(includesTopic)
  const partial = !checked && group.topics.some(includesTopic)
  const branchId = 'topics-' + group.id
  return (
    <div>
      <div className="topic-branch-heading">
        <FilterChoice
          label={group.label}
          count={counts.area.get(group.id)}
          checked={checked}
          disabled={
            !selected && group.topics.every((topic) => covered.has(topic))
          }
          ref={(input) => {
            if (input) input.indeterminate = partial
          }}
          onChange={(e) => toggle('area', group.id, e.target.checked)}
        />
        <button
          type="button"
          aria-label={'Browse ' + group.label + ' topics'}
          aria-expanded={expanded}
          aria-controls={branchId}
          onClick={() => setExpanded(!expanded)}
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
      <div id={branchId} className="topic-children" hidden={!expanded}>
        {expanded &&
          group.topics.map((topic) => (
            <FilterChoice
              key={topic}
              label={topic}
              count={counts.topic.get(topic)}
              checked={covered.has(topic) || topics.has(topic)}
              disabled={covered.has(topic)}
              onChange={(e) => toggle('topic', topic, e.target.checked)}
            />
          ))}
      </div>
    </div>
  )
}

export function SearchFacets({
  params,
  counts,
  toggle,
}: {
  params: URLSearchParams
  counts: FacetCounts
  toggle: Toggle
}) {
  const areas = new Set(params.getAll('area').filter(Boolean))
  const topics = new Set(params.getAll('topic').filter(Boolean))
  const selectedTypes = new Set(params.getAll('type').filter(Boolean))
  const selectedGroups = topicGroups.filter((group) => areas.has(group.id))
  const covered = new Set(selectedGroups.flatMap((group) => group.topics))
  const unknownAreas = [...areas].filter(
    (id) => !selectedGroups.some((group) => group.id === id),
  )
  const topicSelection = [
    ...selectedGroups.map((group) => group.label),
    ...unknownAreas,
    ...topics,
  ]

  function option(
    key: 'area' | 'topic' | 'type',
    value: string,
    available: boolean,
  ) {
    return (
      <FilterChoice
        key={key + '-' + value}
        label={available ? value : value + ' (unavailable)'}
        count={counts[key].get(value)}
        checked={params.has(key, value)}
        onChange={(e) => toggle(key, value, e.target.checked)}
      />
    )
  }
  return (
    <>
      <Facet title="Research topics" selection={topicSelection}>
        <p className="facet-hint">
          Choose an area to include all its topics, or expand it to pick
          individual topics.
        </p>
        {topicGroups.map((group) => (
          <TopicBranch
            key={group.id}
            group={group}
            selected={areas.has(group.id)}
            topics={topics}
            covered={covered}
            counts={counts}
            toggle={toggle}
          />
        ))}
        {unknownAreas.map((id) => option('area', id, false))}
        {[...topics]
          .filter((topic) => !knownTopics.has(topic))
          .map((topic) => option('topic', topic, false))}
      </Facet>
      <Facet title="Contribution types" selection={[...selectedTypes]}>
        {[...new Set([...types, ...selectedTypes])].map((type) =>
          option('type', type, types.includes(type)),
        )}
      </Facet>
    </>
  )
}
