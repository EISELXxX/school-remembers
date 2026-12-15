[Русский](AGENTS.ru.md)

# Maintaining School Remembers

- Read [architecture](ARCHITECTURE.md) and [rights](RIGHTS.md). Preserve source files, identifiers, uncertainty notes and reconstruction disclosures.
- Keep browser code static. Changes to `starter/collection.js` affect both sites. Use fictional test data. Do not put unreviewed content in JS or send archive files to external AI services.
- Run `npm ci --ignore-scripts`, `npm test`, `npx playwright install chromium` and `npm run test:browser`. Review the changed room at narrow and wide widths. Keep both language guides current.
- Describe what changed, what was checked and what remains uncertain. Leave licensing, public deployment and changes to historical claims for explicit maintainer review.
