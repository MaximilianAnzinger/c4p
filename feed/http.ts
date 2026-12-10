import { createHash } from 'node:crypto'
import { createServer } from 'node:http'
import { retrySeconds, snapshotReader } from './catalog.ts'
import { pagesUrl, serializeCalendar } from './ical.ts'

export function calendarServer(readSnapshot = snapshotReader(
  process.env.CATALOG_URL || new URL('calendar/v1.json', pagesUrl).href,
)) {
  return createServer(async (request, response) => {
    const url = URL.parse(request.url ?? '/', 'http://localhost')
    if (url?.pathname !== '/feed.ics') {
      response.writeHead(404).end()
      return
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end()
      return
    }
    const snapshot = await readSnapshot()
    if (!snapshot) {
      response.writeHead(503, { 'Retry-After': retrySeconds, 'Cache-Control': 'no-store' }).end()
      return
    }
    const feed = serializeCalendar(snapshot, url.searchParams)
    const etag = '"' + createHash('sha256').update(feed).digest('base64url') + '"'
    response.setHeader('ETag', etag)
    response.setHeader('Cache-Control', 'public, no-cache')
    const validators = request.headers['if-none-match']?.split(',') ?? []
    if (validators.some((tag) => tag.trim() === '*' || tag.trim().replace(/^W\//, '') === etag)) {
      response.writeHead(304).end()
      return
    }
    response.writeHead(200, {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Length': Buffer.byteLength(feed),
    }).end(request.method === 'HEAD' ? undefined : feed)
  })
}
