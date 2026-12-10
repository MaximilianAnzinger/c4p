# Contributing to C4P

Use **Suggest a call** on the website to send the conference or call name and its official announcement. For an existing entry, open its call page and select **Report a correction**. The form carries the page URL into GitHub so the maintainer knows which edition and track to check. For website bugs and feature requests, open a blank issue in the [issue tracker](https://github.com/MaximilianAnzinger/c4p/issues/new/choose).

## Review a data report

1. Pick a report labeled `cfp-data`. Open the linked organizer page and confirm the conference edition, track, eligible written contributions, and affected facts. For a rating correction, check the ranking publisher's venue entry and round. Ask for clarification on the issue if the source leaves a key detail ambiguous.
2. Edit the [curated directory](src/data/directory.ts) on a branch. Reuse the conference and edition records, adding either when needed. Each independently submittable track gets its own call. Keep existing IDs stable so shared links and past editions continue to work. Record the official CFP, submission portal when available, a separate dates source when applicable, and the date you checked the record.
3. Use the organizer's stated cutoff and UTC offset. Mark the milestones an author must meet as `required`, including mandatory abstract registration. Optional registration is `optional`. Use a date alone when the organizer gives only a date. C4P assumes end of day Anywhere on Earth (UTC−12) when the organizer also omits a zone. An announced track with no published dates can have an empty milestone list. For a verified extension, put the new cutoff in `date` and the old one in `previousDate`. Keep distinct submission rounds on the same call and label each round's milestones. For rating attribution, follow the [venue-rating guidance](README.md#venue-ratings).
4. Run `npm test` and `npm run build` from the repository root. The build checks field types, dates, and references before generating the static pages. Run `npm run preview` and open the affected call under `/c4p/`. Confirm its host, submission details, and source links. For a changed deadline or rating, also check that the call appears in the expected search results.
5. Open a pull request describing the verified change and its source. Reference the report as `Refs #123` to keep it open through publication. After the change merges to `main`, check the successful deployment in [Build and publish](https://github.com/MaximilianAnzinger/c4p/actions/workflows/pages.yml). Open the public call URL, confirm the update, then reply on the report with the call and pull request links and close it.

## Calendar dates and subscriptions

Give each milestone an ID that is unique within its call, including across rounds. Keep the ID when a date, label, or round is corrected so subscribers receive an update to the same calendar event. Reuse existing topic and contribution type names when tagging new calls because subscription links use those values.

Record confirmed conference dates on the edition in `eventDates` as `{ start: '2027-07-12', end: '2027-07-14' }`. Use local dates and include the final day. For a one-day event, enter the same date twice. A workshop with its own published attendance dates can also set `eventDates` on its call. Omit unpublished dates.
