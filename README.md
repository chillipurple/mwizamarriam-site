# mwizamarriam.com

Static Astro site for Mwiza Marriam, built on the Hope Education Project site's pattern (layout standard, components,
Cloudflare Pages hosting) in Mwiza's own identity: orange #F79430 and gold #FAB22D from her wordmark, Playfair Display
headings, Inter body text, her orange pattern band.

- `npm install`, then `npm run build` (output in `dist/`), `npm run preview` to view at http://localhost:4321.
- Pages: `src/pages/` (home, about-mwiza, overseas-workers-voices-uganda, hope-education-project, media, contact,
  updates, 404). Every WordPress address is kept; `public/_redirects` sends /blog/, the two placeholder posts and the
  date archives to /updates/ or /media/.
- Updates: one Markdown file per entry in `src/content/updates/` (title, date, dateLabel, summary, optional image and
  source link; `draft: true` keeps an entry out until its facts are confirmed). 100-200 words, one photograph.
- Photographs: `src/assets/` (Astro makes AVIF and WebP sizes at build). The new ones are WhatsApp copies; replace
  them with the photographer's originals under the same file names when they arrive.
- Site facts (email, phone, address, menu, Web3Forms key): `src/data/site.json`.
- Contact form: Web3Forms. Set Mwiza's own access key in `site.json` before launch (currently a placeholder).
- Wording changes from the WordPress site, awaiting approval: `CHANGES.md`.
