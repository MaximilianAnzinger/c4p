import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { CalendarPage } from './CalendarPage'
export { pagePaths, validateCatalog } from './catalog'
export { calendarEvents } from './calendar-data'

export function renderPage(path: string) {
  const base = import.meta.env.BASE_URL
  const location = base + path.slice(1)
  return renderToString(
    <StaticRouter basename={base} location={location}>
      <App calendarPage={<CalendarPage />} />
    </StaticRouter>,
  )
}
