# C4P

C4P is a static directory of conference manuscript calls. Researchers can browse the directory and follow permanent links to individual tracks.

## Local development

Install Node.js 24 or later, then run `npm ci` and `npm run dev`. Open the local URL ending in `/c4p/`.

Run `npm test` for the tests. Run `npm run build` to typecheck the application, validate the curated records, and generate static HTML in `dist/`. Use `npm run preview` to browse the production build.

To run the Chromium search smoke test, install the browser once with `npx playwright install --only-shell chromium`. After building, run `npm run test:browser`. The test starts its own production preview of `dist/`.

## Publishing

Select **GitHub Actions** as the source in the repository’s **Settings → Pages**. Merging to `main` builds and publishes the directory at `https://maximiliananzinger.github.io/c4p/`. Each public route has its own HTML file, so a shared link can be opened or refreshed directly.

The application code is licensed under the [MIT License](LICENSE).
