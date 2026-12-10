import type { Call, Rating, Venue } from './catalog.ts'

// CORE became ICORE. A venue has one current rating from this publisher.
export function ratingSystemId(system: string) {
  const id = system.toLowerCase()
  return id === 'core' ? 'icore' : id
}

export function ratingKey(rating: Pick<Rating, 'system' | 'value'>) {
  return `${encodeURIComponent(rating.system)}:${encodeURIComponent(rating.value)}`
}

export function ratingOptions(venues: readonly Venue[]) {
  const systems = new Map<string, Set<string>>()
  for (const venue of venues) {
    for (const { system, value } of venue.ratings ?? []) {
      const values = systems.get(system) ?? new Set<string>()
      values.add(value)
      systems.set(system, values)
    }
  }
  return [...systems.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([system, values]) => ({ system, values: [...values].sort() }))
}

export function matchesRatings(venue: Venue, selected: ReadonlySet<string>) {
  return (
    !selected.size ||
    Boolean(venue.ratings?.some((rating) => selected.has(ratingKey(rating))))
  )
}

export function canShowCallGrade(call: Call, rating: Rating) {
  // CORE's reporting guidance restricts inline grades to the main event's
  // fully refereed, full-length papers. The host can still match a filter.
  return (
    ratingSystemId(rating.system) !== 'icore' ||
    (call.fullResearchPaper === true && !call.workshop)
  )
}
