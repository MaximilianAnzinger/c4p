# C4P

C4P is a static directory of conference manuscript calls. Researchers can browse the directory and follow permanent links to individual tracks.

## Search by destination

Choose **Map** in Search or use the continent, region, country and city filters in either view. Each marker counts distinct editions at the grouped locations. A multi-city edition can appear in several places and still counts once in the results. Editions without a confirmed city remain in the list. Copying a search link preserves the view and filters.

The map uses approximate city centers and locally served [Natural Earth country outlines](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/). The [SVG path data](src/assets/countries.json) uses simplified outer boundaries in tenths of a degree, with longitude as x and negative latitude as y.

To regenerate the outlines from the pinned source with Python 3, run

```sh
curl -fsSL https://raw.githubusercontent.com/nvkelso/natural-earth-vector/9380cca83db5f9aef52d5e762765100745f84b27/geojson/ne_50m_admin_0_countries.geojson -o /tmp/c4p-countries.geojson
python3 scripts/map-outlines.py < /tmp/c4p-countries.geojson > /tmp/c4p-countries.json && mv /tmp/c4p-countries.json src/assets/countries.json
```

## Contributing

Use **Suggest a call** on the site to send a conference name and its official CFP. Use **Report a correction** on any call page to identify a change. Maintainers can find submitted leads in the [CFP data queue](https://github.com/MaximilianAnzinger/c4p/issues?q=is%3Aissue%20is%3Aopen%20label%3Acfp-data). See the [curation workflow](CONTRIBUTING.md) to verify and publish an update.

## Local development

Install Node.js 24 or later, then run `npm ci` and `npm run dev`. Open the local URL ending in `/c4p/`.

Run `npm run check` before opening a PR. It runs ESLint, Prettier, TypeScript, and unit tests. Use `npm run format` to apply formatting.

Run `npm test` for the tests. Run `npm run build` to typecheck the application, validate the curated records, and generate static HTML in `dist/`. Use `npm run preview` to browse the production build.

To run the Chromium tests, install the browser once with `npx playwright install --only-shell chromium`. After building, run `npm run test:browser`. The tests start a production preview of `dist/`. After deployment, the Pages workflow verifies the live directory, shared searches, direct track URLs and GitHub reporting links. To repeat that check, run `C4P_PAGES_URL=https://maximiliananzinger.github.io/c4p/ npm run test:browser -- e2e/release.spec.ts`.

## Publishing

Select **GitHub Actions** as the source in the repository’s **Settings → Pages**. Merging to `main` builds and publishes the directory at `https://maximiliananzinger.github.io/c4p/`. Each public route has its own HTML file, so a shared link can be opened or refreshed directly.

The application code is licensed under the [MIT License](LICENSE).

## Venue ratings

Each recorded rating identifies the venue, rating system, original grade, ranking round, and publisher's source. Ratings from different systems can be selected together in search. The directory uses individually verified venue records.

For CORE/ICORE, the grade covers full-length, fully refereed research papers at the listed conference. For workshops, posters, and other contributions, the directory, search results, and call details display the grade beside the named host conference. The conference name links to the host’s ratings and each grade links to its publisher. See the [publisher’s reporting and usage guidance](https://portal.core.edu.au/about.html). The application license covers the code. Ranking systems and third-party material retain their original attribution.

The China Computer Federation (CCF) also limits its conference recommendations to full or regular papers at the listed venue. Other tracks display CCF grades as host conference ratings. [CCF 2026 selection and scope](https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml)
