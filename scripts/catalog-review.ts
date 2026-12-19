import { isDeepStrictEqual } from 'node:util'
import type { Directory } from '../src/catalog.ts'

export function compare(
  before: Directory,
  after: Directory,
  oldPaths: string[],
  newPaths: string[],
) {
  const removed = oldPaths.filter((path) => !newPaths.includes(path))
  const lines = removed.map((path) => 'Broken permanent URL: ' + path)
  let blocked = removed.length > 0
  for (const kind of ['venues', 'editions', 'calls'] as const) {
    const old = new Map(before[kind].map((row) => [row.id, row] as const))
    const added = after[kind].filter((row) => !old.has(row.id))
    const changed = after[kind].filter(
      (row) => old.has(row.id) && !isDeepStrictEqual(row, old.get(row.id)),
    )
    const missing = before[kind].filter(
      (row) => !after[kind].some((next) => next.id === row.id),
    )
    if (missing.length) blocked = true
    if (added.length || changed.length || missing.length) {
      lines.push(
        kind +
          ': ' +
          added.length +
          ' added, ' +
          changed.length +
          ' updated, ' +
          missing.length +
          ' removed',
      )
      for (const row of missing) lines.push('- ' + row.id)
      for (const row of added) lines.push('+ ' + row.id)
      for (const row of changed) {
        const previous = old.get(row.id)
        const dates = (call: Directory['calls'][number]) =>
          call.milestones
            .map((m) =>
              [m.label, m.round, m.date, m.zone].filter(Boolean).join(' '),
            )
            .join(', ') || 'none'
        const detail =
          previous &&
          'milestones' in previous &&
          'milestones' in row &&
          dates(previous) !== dates(row)
            ? ': ' + dates(previous) + ' -> ' + dates(row)
            : ''
        lines.push('~ ' + row.id + detail)
      }
    }
  }
  return { lines, blocked }
}
