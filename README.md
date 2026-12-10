# C4P

C4P is a static directory of conference manuscript calls. Researchers can browse the directory and follow permanent links to individual tracks.

## Contributing

Use **Suggest a call** on the site to send a conference name and its official CFP. Use **Report a correction** on any call page to identify a change. Maintainers can find submitted leads in the [CFP data queue](https://github.com/MaximilianAnzinger/c4p/issues?q=is%3Aissue%20is%3Aopen%20label%3Acfp-data). See the [curation workflow](CONTRIBUTING.md) to verify and publish an update.

## Local development

Install Node.js 24 or later, then run `npm ci` and `npm run dev`. Open the local URL ending in `/c4p/`.

Run `npm test` for the tests. Run `npm run build` to typecheck the application, validate the curated records, and generate static HTML in `dist/`. Use `npm run preview` to browse the production build.

To run the Chromium browser tests, install the browser once with `npx playwright install --only-shell chromium`. After building, run `npm run test:browser`. The tests start their own production preview of `dist/`. To exercise subscriptions locally, set `VITE_CALENDAR_FEED_URL=http://127.0.0.1:4180/feed.ics` for both the build and the browser tests. Playwright starts a feed service connected to the preview's catalog.

## Publishing

Select **GitHub Actions** as the source in the repository’s **Settings → Pages**. Merging to `main` builds and publishes the directory at `https://maximiliananzinger.github.io/c4p/`. Each public route has its own HTML file, so a shared link can be opened or refreshed directly.

The application code is licensed under the [MIT License](LICENSE).

## Calendar subscriptions

The Calendar page lets visitors combine conferences, topics and contribution types. **Open in calendar app** launches a subscription. **Copy subscription link** gives visitors an HTTPS URL they can paste into Fantastical’s **New Calendar Subscription**, Google Calendar’s **From URL**, or Outlook’s **Subscribe from web**. The subscription covers matching dates across all editions, including future additions. Calendar apps choose when to refresh.

The Pages build publishes `/c4p/calendar/v1.json` with the same dates as the calendar view. A small Node service reads that snapshot and serves filtered iCalendar feeds from the VM. Set up the service once the Pages snapshot is available.

1. On a VM with Docker and the Compose plugin, check out the release and run `docker compose up -d --build` from the repository root. The service listens on `127.0.0.1:8080`. Verify it with `curl --fail 'http://127.0.0.1:8080/feed.ics?venue=iticse&dates=required'`. A successful response begins with `BEGIN:VCALENDAR`.
2. Point a durable public hostname at the VM. Route HTTPS traffic to the loopback port using the host’s reverse proxy. For example, with Caddy running on the host, replace the example hostname in this site block:

   ```caddyfile
   calendar.example.org {
       reverse_proxy 127.0.0.1:8080
   }
   ```

3. Verify the public feed with `curl --fail --head https://calendar.example.org/feed.ics`. Set the GitHub Actions **repository variable** `VITE_CALENDAR_FEED_URL` to the complete public HTTPS URL ending in `/feed.ics`. Run **Build and publish** on `main` to rebuild Pages. With the variable unset, visitors can still browse and filter dates.

The service checks the published catalog on demand every five minutes and shares the cached data across subscribers. A failed refresh keeps the last good snapshot in memory. A fresh container returns HTTP 503 until it can load a valid snapshot. Use `docker compose logs calendar` to inspect refresh failures. Catalog edits become available after Pages publishes them. To upgrade the service itself, update the checkout and rerun `docker compose up -d --build`.

## Venue ratings

Each recorded rating identifies the venue, rating system, original grade, ranking round, and publisher's source. Ratings from different systems can be selected together in search. The directory uses individually verified venue records.

For CORE/ICORE, show grades alongside the conference and its full-length, fully refereed research papers. A workshop, poster, or other contribution can match its host's rating. Its listing links to the rated host by name. See the [publisher’s reporting and usage guidance](https://portal.core.edu.au/about.html). The application license covers the code. Ranking systems and third-party material retain their original attribution.
