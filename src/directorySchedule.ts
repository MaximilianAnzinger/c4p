import type { Call } from './catalog.ts'
import { deadlineState, deadlineSummary } from './deadlines.ts'

export type DirectoryTab = 'Upcoming' | 'Announced' | 'Closed'
export type DeadlineGroup = {
  key: string
  day?: string
  date: string
  rows: { call: Call; label: string; instant: number }[]
}

export function directorySchedule(
  calls: Call[],
  tab: DirectoryTab,
  now: number,
) {
  const counts = { Upcoming: 0, Announced: 0, Closed: 0 }
  const groups = new Map<string, DeadlineGroup>()
  for (const call of calls) {
    const state = deadlineState(call, now, 'cutoff')
    const status =
      state.status === 'Closed'
        ? 'Closed'
        : state.status === 'Open' || state.milestone?.kind === 'required'
          ? 'Upcoming'
          : 'Announced'
    counts[status]++
    if (status !== tab) continue

    const { day, date, label } = deadlineSummary(call, state)
    const key =
      day ?? (call.rollingPresentationThrough ? 'rolling' : 'unannounced')
    let group = groups.get(key)
    if (!group) {
      group = { key, day, date, rows: [] }
      groups.set(key, group)
    }
    group.rows.push({ call, label, instant: state.instant ?? 0 })
  }

  const direction = tab === 'Closed' ? -1 : 1
  const ordered = [...groups.values()].sort((a, b) => {
    if (a.day && b.day) return direction * a.day.localeCompare(b.day)
    if (!a.day && !b.day) return 0
    // Undated announcements come first. Rolling calls follow dated open calls.
    const undatedOrder = tab === 'Announced' ? -1 : 1
    return a.day ? -undatedOrder : undatedOrder
  })
  for (const group of ordered) {
    group.rows.sort(
      (a, b) =>
        direction * (a.instant - b.instant) ||
        a.call.title.localeCompare(b.call.title),
    )
  }
  return { counts, groups: ordered }
}
