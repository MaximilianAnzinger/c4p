import { CalendarDays, List, Medal } from 'lucide-react'
import type { Call } from './catalog'
import {
  CallDeadline,
  CallMeta,
  CallRankings,
  CallTitle,
  CallTopics,
} from './CallParts'
import './comparison.css'

export function ComparisonRows({ calls }: { calls: Call[] }) {
  return (
    <div className="comparison-rows">
      {/* Keep table navigation available when narrow screens display each row as a grid. */}
      <table role="table" aria-label="Compare submission calls">
        <colgroup>
          <col className="comparison-call-col" />
          <col className="comparison-rating-col" />
          <col />
        </colgroup>
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">
              <span>
                <List aria-hidden="true" />
                Conference and call
              </span>
            </th>
            <th scope="col" role="columnheader">
              <span>
                <Medal aria-hidden="true" />
                Venue ratings
              </span>
            </th>
            <th scope="col" role="columnheader">
              <span>
                <CalendarDays aria-hidden="true" />
                Deadline
              </span>
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {calls.map((call) => (
            <tr key={call.id} role="row">
              <td
                role="rowheader"
                className="comparison-identity"
                aria-labelledby={'title-' + call.id}
              >
                <CallTitle call={call} />
                <CallMeta call={call} />
                <CallTopics call={call} />
              </td>
              <td role="cell">
                <CallRankings call={call} showUnrated />
              </td>
              <td role="cell" className="comparison-due">
                <CallDeadline call={call} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
