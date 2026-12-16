# C4P

C4P is a static directory of conference manuscript calls. Researchers can browse the directory and follow permanent links to individual tracks.

## Contributing

Use **Suggest a call** on the site to send a conference name and its official CFP. Use **Report a correction** on any call page to identify a change. Maintainers can find submitted leads in the [CFP data queue](https://github.com/MaximilianAnzinger/c4p/issues?q=is%3Aissue%20is%3Aopen%20label%3Acfp-data). See the [curation workflow](CONTRIBUTING.md) to verify and publish an update.

## Local development

Install Node.js 24 or later, then run `npm ci` and `npm run dev`. Open the local URL ending in `/c4p/`.

Run `npm test` for the tests. Run `npm run build` to typecheck the application, validate the curated records, and generate static HTML in `dist/`. Use `npm run preview` to browse the production build.

To run the Chromium tests, install the browser once with `npx playwright install --only-shell chromium`. After building, run `npm run test:browser`. The tests start a production preview of `dist/`. After deployment, the Pages workflow verifies the live directory, shared searches, direct track URLs and GitHub reporting links. To repeat that check, run `C4P_PAGES_URL=https://maximiliananzinger.github.io/c4p/ npm run test:browser -- e2e/release.spec.ts`.

## Publishing

Select **GitHub Actions** as the source in the repository’s **Settings → Pages**. Merging to `main` builds and publishes the directory at `https://maximiliananzinger.github.io/c4p/`. Each public route has its own HTML file, so a shared link can be opened or refreshed directly.

The application code is licensed under the [MIT License](LICENSE).

## Venue ratings

Each recorded rating identifies the venue, rating system, original grade, ranking round, and publisher's source. Ratings from different systems can be selected together in search. The directory uses individually verified venue records.

For CORE/ICORE, the grade covers full-length, fully refereed research papers at the listed conference. For workshops, posters, and other contributions, the directory, search results, and call details display the grade beside the named host conference. The conference name links to the host’s ratings and each grade links to its publisher. See the [publisher’s reporting and usage guidance](https://portal.core.edu.au/about.html). The application license covers the code. Ranking systems and third-party material retain their original attribution.

The China Computer Federation (CCF) also limits its conference recommendations to full or regular papers at the listed venue. Other tracks display CCF grades as host conference ratings. [CCF 2026 selection and scope](https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml)

## Calendar subscriptions

The Calendar page shows local deadlines and conference or workshop dates. Visitors can filter across conference series, topics, and contribution types, then open the feed in their calendar app or copy its HTTPS subscription URL. Matching dates from future editions appear on the next client refresh after publication.

GitHub Pages publishes a calendar snapshot at `/c4p/calendar/v2.json`. A stateless Go service on Kubernetes filters the preformatted events and serves `/feed.ics`. The service uses the Go standard library and runs as an unprivileged user in a minimal container. See the [Kubernetes deployment guide](docs/calendar-deployment.md) for installing the image and connecting Pages to the feed.

To exercise subscriptions locally with Go installed, set `VITE_CALENDAR_FEED_URL=http://127.0.0.1:4180/feed.ics` for both `npm run build` and `npm run test:browser`. Playwright starts the preview and the Go feed together. Run the service tests separately with `go -C feed test -race ./...`.
