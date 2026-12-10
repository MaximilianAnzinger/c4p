import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { calendarEvents, pagePaths, renderPage, validateCatalog } from '../.prerender/entry-server.js'

validateCatalog()
await mkdir('dist/calendar', { recursive: true })
await writeFile('dist/calendar/v1.json', JSON.stringify({
  version: 1,
  publishedAt: new Date().toISOString(),
  events: calendarEvents,
}))
const template = await readFile('dist/index.html', 'utf8')
for (const path of [...pagePaths(), '/404.html']) {
  const markup = renderPage(path)
  const title = markup.match(/<title>[^<]*<\/title>/u)?.[0]
  const page = title ? template.replace(/<title>[^<]*<\/title>/u, () => title) : template
  const output = path === '/404.html' ? 'dist/404.html' : join('dist', path, 'index.html')
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, page.replace('<!--app-html-->', () => title ? markup.replace(title, '') : markup))
}
