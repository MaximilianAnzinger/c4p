import { Fragment } from 'react'
import { milestoneId, type Call, type Milestone } from './catalog'
import { formatMilestoneDate } from './deadlines'

function milestoneLabel(milestone: Milestone) {
  const { kind, label } = milestone
  if (
    (kind !== 'required' && kind !== 'optional') ||
    label.toLowerCase().includes(kind)
  )
    return label
  return `${label} (${kind})`
}

export function KeyDates({ call, closed }: { call: Call; closed: boolean }) {
  if (!call.milestones.length && !call.rollingPresentationThrough)
    return <p>Deadline to be announced</p>

  const rounds = new Map<string, Milestone[]>()
  for (const milestone of call.milestones) {
    const round = milestone.round ?? ''
    const milestones = rounds.get(round)
    if (milestones) milestones.push(milestone)
    else rounds.set(round, [milestone])
  }
  const usesAoE = call.milestones.some(
    (m) =>
      m.zone === 'AoE' ||
      (!m.zone &&
        m.kind !== 'information' &&
        [m.date, m.previousDate].some((date) => date?.length === 10)),
  )

  return (
    <>
      {call.rollingPresentationThrough && (
        <p>
          {closed
            ? 'The presentation opportunity for this edition has ended.'
            : 'Rolling submissions. The organizers give no fixed deadline for presentation at this edition.'}
        </p>
      )}
      {Array.from(rounds.values()).some(
        (milestones) =>
          milestones.filter((m) => m.kind === 'required').length > 1,
      ) && (
        <p>
          To start a submission, meet the first required deadline for your
          round.
        </p>
      )}
      {Array.from(rounds, ([round, milestones]) => (
        <Fragment key={round}>
          {(round || rounds.size > 1) && <h3>{round || 'General dates'}</h3>}
          <ul className="dates">
            {milestones.map((m) => (
              <li key={milestoneId(m)}>
                <span>{milestoneLabel(m)}</span>
                <strong>
                  <time dateTime={m.date}>{formatMilestoneDate(m)}</time>
                </strong>
                {m.previousDate && (
                  <small>
                    Extended from{' '}
                    <time dateTime={m.previousDate}>
                      {formatMilestoneDate({
                        ...m,
                        date: m.previousDate,
                        zone: m.previousDate.length === 10 ? m.zone : undefined,
                      })}
                    </time>
                  </small>
                )}
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
      {usesAoE && (
        <p className="source-note">AoE means Anywhere on Earth (UTC−12).</p>
      )}
    </>
  )
}
