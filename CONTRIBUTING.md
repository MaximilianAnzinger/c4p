# Contributing to C4P

Use **Suggest a call** on the website to send the conference or call name and its official announcement. For an existing entry, open its call page and select **Report a correction**. The form carries the page URL into GitHub so the maintainer knows which edition and track to check. For website bugs and feature requests, open a blank issue in the [issue tracker](https://github.com/MaximilianAnzinger/c4p/issues/new/choose).

## Change the website

Start a branch from `main`. Use Node.js 24 to match CI (`nvm use` if you use nvm), then follow the [local setup](README.md#local-development).

- Start with [App.tsx](src/App.tsx) for routes. Page components and styles live in [src](src/), with shared UI in [src/components](src/components/).
- Cover behavior changes in [unit tests](tests/) or [Playwright tests](e2e/). To run the same build and browser checks as CI, run these commands from the repository root.

```sh
npm ci
npm test
npm run build
npx playwright install --only-shell chromium
npm run test:browser
```

Open a PR against `main`. Explain the change and how you tested it. For visual changes, attach desktop and mobile screenshots before and after the change, using the same page and filters. For new views, include just the result. Remove unused template sections.

## Review a data report

From this checkout, run `$curate-cfp-data` in Codex or `/curate-cfp-data` in Claude Code to process the open `cfp-data` queue. A report for a conference or any of its tracks triggers a check of all manuscript calls in that edition. The skill uses an authenticated GitHub CLI (`gh`), web search and independent reviewer agents to include the verified additions and corrections in the same data PR.

When organizers explicitly say submissions have yet to open, record their published opening as an `opens` milestone. For a day-only opening, C4P assumes the start of the day in the stated zone, falling back to Anywhere on Earth. If the opening date is unknown, set `awaitingOpening` to `true` and remove it when you verify that submissions have opened. Keep any published cutoff on the record.

For rolling journal submissions that qualify for presentation at a conference, describe the organizer’s eligibility rule in the summary. Set `rollingPresentationThrough` to the last day of the edition so C4P can archive it. If the organizers close presentation eligibility earlier, update it to the last eligible day. The journal can continue to accept papers after the presentation opportunity ends.

Reuse topic labels from the [search topic tree](src/topics.ts) when tagging a call. If its CFP needs a new label, add it to the relevant group. An interdisciplinary topic can appear in more than one group. Keep group IDs stable for shared searches.

Keep the organizer’s wording in `location`. Reference stable IDs from the [location registry](src/locations.ts) in `placeIds`, for example `['dublin']` or `['kyoto', 'hengqin']`. Reuse existing IDs even if the spelling changes. Add each confirmed host city with its country and approximate center (latitude, longitude). Most coordinates come from [Natural Earth](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/). Use [UN M49](https://unstats.un.org/unsd/methodology/m49/) subregions for new countries. For partial announcements record only the known geography, without coordinates. Online-only editions and unknown hosts use an empty list.

1. Pick a report labeled `cfp-data`. Open the linked organizer page and confirm the conference edition, track, eligible written contributions, and affected facts. For a rating correction, check the ranking publisher's venue entry and round. Ask for clarification on the issue if the source leaves a key detail ambiguous.
2. Edit the relevant [conference data file](src/data/) on a branch. Add new venues to the file for their research area. Register any new file in the [directory index](src/data/directory.ts). Reuse the conference and edition records, adding either when needed. Each independently submittable track gets its own call. Keep existing IDs stable so shared links and past editions continue to work. Record the official CFP, submission portal when available, a separate dates source when applicable, and the date you checked the record.
3. Use the organizer's stated cutoff and UTC offset. Mark the milestones an author must meet as `required`, including mandatory abstract registration. Optional registration is `optional`. Use a date alone when the organizer gives only a date. C4P assumes end of day Anywhere on Earth (UTC−12) when the organizer also omits a zone. An announced track with no published dates can have an empty milestone list. For a verified extension, put the new cutoff in `date` and the old one in `previousDate`. Keep distinct submission rounds on the same call and label each round's milestones. For rating attribution, follow the [venue-rating guidance](README.md#venue-ratings).
4. Run `npm test` and `npm run build` from the repository root. The build checks field types, dates, and references before generating the static pages. Run `npm run preview` and open the affected call under `/c4p/`. Confirm its host, submission details, and source links. For a changed deadline or rating, also check that the call appears in the expected search results.
5. Open a pull request against the default branch describing the verified change and its source. Include a separate `Closes #123` line in the PR description for each report the change fully resolves. GitHub closes those reports on merge. After deployment, check [Build and publish](https://github.com/MaximilianAnzinger/c4p/actions/workflows/pages.yml), confirm the update at the public call URL, and reply on the report with the call and pull request links.
