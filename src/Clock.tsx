import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { calls } from './catalog'
import { deadlineInstant } from './deadlines'

const ClockContext = createContext(0)

export function Clock({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const cutoffs = calls
      .flatMap((call) =>
        call.milestones
          .filter((m) => m.kind === 'required' || m.kind === 'opens')
          .map((m) => deadlineInstant(m))
          .concat(
            call.rollingPresentationThrough
              ? [deadlineInstant({ date: call.rollingPresentationThrough })]
              : [],
          ),
      )
      .sort((a, b) => a - b)
    function refresh() {
      clearTimeout(timer)
      const current = Date.now()
      setNow(current)
      const next = cutoffs.find((at) => at >= current)
      if (next !== undefined)
        timer = setTimeout(refresh, Math.min(next - current + 1, 2_147_483_647))
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])
  return <ClockContext.Provider value={now}>{children}</ClockContext.Provider>
}

export const useNow = () => useContext(ClockContext)
