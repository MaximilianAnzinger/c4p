import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@fontsource-variable/geist'
import './index.css'
import './calendar.css'

// The catalog projection is only needed when the calendar route is opened.
const CalendarPage = lazy(() => import('./CalendarPage').then(module => ({ default: module.CalendarPage })))

const root = document.getElementById('root')!
// React manages the route title after mounting.
document.head.querySelector('title')?.remove()

// A shared search URL or a deadline crossing since publication can change the
// first client render. Reconcile from the live URL and clock on every visit.
createRoot(root).render(
  // Filter controls read from the URL on every keystroke.
  <BrowserRouter basename={import.meta.env.BASE_URL} useTransitions={false}>
    <App calendarPage={
      <Suspense fallback={<p role="status">Loading calendar…</p>}>
        <CalendarPage />
      </Suspense>
    } />
  </BrowserRouter>,
)
