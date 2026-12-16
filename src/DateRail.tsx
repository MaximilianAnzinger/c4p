import { CalendarDays, ChevronRight } from 'lucide-react'
import { CallMeta, CallRankings, CallTitle, CallTopics } from './CallParts'
import type { DeadlineGroup } from './directorySchedule'
import './date-rail.css'

export function DateRail({ groups }: { groups: DeadlineGroup[] }) {
  return (
    <div className="date-rail">
      {groups.map(({ key, date, day, rows }) => {
        const labelId = 'rail-date-' + key
        return (
          <div
            key={key}
            className="rail-day"
            role="group"
            aria-labelledby={labelId}
          >
            <div className="rail-stamp">
              {day ? (
                <time dateTime={day} id={labelId}>
                  <span className="sr-only">{date}</span>
                  <b aria-hidden="true">{day.slice(8)}</b>
                  <span aria-hidden="true">
                    {date.slice(date.indexOf(' ') + 1)}
                  </span>
                </time>
              ) : (
                <span className="rail-undated" id={labelId}>
                  <CalendarDays size={20} aria-hidden="true" />
                  <span className="rail-undated-label">{date}</span>
                  <span className="rail-short-label" aria-hidden="true">
                    {key === 'rolling' ? 'Rolling' : 'TBA'}
                  </span>
                </span>
              )}
            </div>
            <div className="rail-entries">
              {rows.map(({ call, label }) => (
                <article key={call.id} aria-describedby={labelId}>
                  <CallTitle call={call} />
                  <CallMeta call={call} />
                  <CallTopics call={call} />
                  <CallRankings call={call} />
                  <p className="rail-milestone">
                    <CalendarDays size={13} aria-hidden="true" />
                    {label}
                  </p>
                  <ChevronRight
                    className="rail-open"
                    size={18}
                    aria-hidden="true"
                  />
                </article>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
