import type { Call, Milestone } from './catalog.ts'

type DeadlineState = {
  status: 'Open' | 'Opens later' | 'Closed' | 'Deadline to be announced'
  milestone?: Milestone
  instant?: number
  round?: string
}

export function deadlineSummary(
  call: Call,
  { milestone, status, round }: DeadlineState,
) {
  if (call.rollingPresentationThrough) {
    if (status === 'Closed') {
      const day = call.rollingPresentationThrough
      return {
        label: 'Presentation opportunity ended',
        day,
        date: displayDate(day),
      }
    }
    return { label: 'Submission schedule', date: 'Rolling submissions' }
  }
  const day = milestone?.date.slice(0, 10)
  const label = [
    status === 'Opens later' && status,
    round,
    milestone?.label ?? 'Submission deadline',
  ]
    .filter(Boolean)
    .join(' · ')

  return {
    label: status === 'Closed' ? status : label,
    day,
    date: day ? displayDate(day) : 'To be announced',
  }
}

export function validDate(value: string) {
  const shape =
    /^\d{4}-\d{2}-\d{2}(?:T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d))?$/
  const day = value.slice(0, 10)
  const date = new Date(day + 'T00:00:00Z')
  return (
    shape.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === day
  )
}

export function displayDate(date: string, month: 'short' | 'long' = 'short') {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date.slice(0, 10) + 'T00:00:00Z'))
}

// For a named regional zone, the curator supplies the local timestamp and
// the applicable UTC offset, which resolves daylight-saving transitions.
function dateOnlyOffset(zone?: string) {
  if (!zone || zone === 'AoE') return '-12:00'
  if (zone === 'UTC' || zone === 'GMT' || zone === 'Z') return 'Z'
  const offset = /^(?:UTC|GMT)?([+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(zone)
  if (offset) return offset[1]
  throw Error('Include an explicit timestamp and UTC offset for zone ' + zone)
}

export function deadlineInstant(
  milestone: Pick<Milestone, 'date' | 'zone'> & { kind?: Milestone['kind'] },
) {
  if (milestone.date.length !== 10) return Date.parse(milestone.date)
  const time = milestone.kind === 'opens' ? '00:00:00.000' : '23:59:59.999'
  return Date.parse(
    `${milestone.date}T${time}${dateOnlyOffset(milestone.zone)}`,
  )
}

export function formatMilestoneDate(milestone: Milestone) {
  const day = displayDate(milestone.date)
  if (milestone.date.length === 10) {
    if (milestone.kind === 'information') return day
    const zone = milestone.zone === 'AoE' ? 'AoE (UTC−12)' : milestone.zone
    if (milestone.kind === 'opens')
      return zone
        ? `${day} · Start of day ${zone} (opening time assumed)`
        : `${day} · Start of day AoE (UTC−12, opening time and zone assumed)`
    return `${day} · End of day ${zone ?? 'AoE (UTC−12, assumed)'}`
  }
  const offset = milestone.date.slice(19)
  const zone = ['Z', '+00:00', '-00:00'].includes(offset)
    ? 'UTC'
    : 'UTC' + offset.replace('-', '−')
  const time =
    milestone.date.slice(17, 19) !== '00'
      ? milestone.date.slice(11, 19)
      : milestone.date.slice(11, 16)
  const label =
    milestone.zone &&
    milestone.zone.replace('-', '−') !== zone &&
    milestone.zone !== offset
      ? `${milestone.zone} (${zone})`
      : zone
  return `${day} · ${time} ${label}`
}

export function deadlineState(
  call: Pick<
    Call,
    'milestones' | 'awaitingOpening' | 'rollingPresentationThrough'
  >,
  now = Date.now(),
  prefer: 'opening' | 'cutoff' = 'opening',
): DeadlineState {
  if (call.rollingPresentationThrough) {
    const end = deadlineInstant({ date: call.rollingPresentationThrough })
    return now <= end ? { status: 'Open' } : { status: 'Closed', instant: end }
  }
  const rounds = new Map<string | undefined, Milestone[]>()
  for (const milestone of call.milestones) {
    if (
      !milestone.round &&
      milestone.kind !== 'required' &&
      milestone.kind !== 'opens'
    ) {
      // An ungrouped notification can apply to the call as a whole.
      continue
    }
    const round = rounds.get(milestone.round)
    if (round) round.push(milestone)
    else rounds.set(milestone.round, [milestone])
  }

  const states: DeadlineState[] = []
  for (const [round, milestones] of rounds) {
    const opening = milestones.find((milestone) => milestone.kind === 'opens')
    const [cutoff] = milestones
      .filter((milestone) => milestone.kind === 'required')
      .sort((a, b) => deadlineInstant(a) - deadlineInstant(b))
    const opensLater = opening && deadlineInstant(opening) > now
    const waitingForPortal = opensLater || (call.awaitingOpening && !opening)
    if (opensLater && (prefer === 'opening' || !cutoff)) {
      states.push({
        status: 'Opens later',
        round,
        milestone: opening,
        instant: deadlineInstant(opening),
      })
      continue
    }
    if (!cutoff) {
      states.push({
        status: waitingForPortal ? 'Opens later' : 'Deadline to be announced',
        round,
      })
      continue
    }
    const instant = deadlineInstant(cutoff)
    let status: DeadlineState['status'] = 'Closed'
    if (now <= instant) status = waitingForPortal ? 'Opens later' : 'Open'
    states.push({
      status,
      round,
      milestone: cutoff,
      instant,
    })
  }
  // Show the earliest actionable round, then the next opening, then unknown
  // deadlines. Once every round has closed, show its final signup cutoff.
  states.sort((a, b) => (a.instant ?? Infinity) - (b.instant ?? Infinity))
  if (prefer === 'cutoff') {
    const next = states.find(
      (state) =>
        state.status !== 'Closed' && state.milestone?.kind === 'required',
    )
    if (next) return next
  }
  return (
    states.find((state) => state.status === 'Open') ??
    states.find((state) => state.status === 'Opens later') ??
    states.find((state) => state.status === 'Deadline to be announced') ??
    states.at(-1) ?? {
      status: call.awaitingOpening ? 'Opens later' : 'Deadline to be announced',
    }
  )
}
