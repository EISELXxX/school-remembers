[Русский](ARCHITECTURE.ru.md)

# Architecture

## Request path

1. `index.html` loads shared styles and `app.js`. `routes.js` resolves five hash routes, including old bookmarks. Home and About render directly. The history, timeline and director modules load on first visit. A generation number prevents slow imports from replacing a later navigation.
2. Each interactive room renders markup and mounts listeners. Leaving it disconnects observers, pauses active media and removes handlers through cleanup functions. The shared native dialog restores focus on close.
3. `timeline-data.js` assembles stories, alumni and corrections from the batch and intake modules. The order of attachments, replacements and editorial updates matters. `starter/collection.js` filters normalized text and groups decades. `timeline.js` renders cards, source links and graduate details.
4. `photos.js` combines the image registries. A story’s `photoIds` point to registry keys. A record may have an `originalId`. A preview in `photo-display-data.js` can replace a large image in the gallery. `source.html?photo=history21` opens the full source through `source.js`. SVG bounds account for crops and rotation.
5. `history-wall-data.js` stores marker positions, fragments and source references. `history-wall.js` validates the wall before drawing it. `history-supplement.js` preserves the booklet account. Director records feed `director-tree.js` and `directors.js`. The Zhaksybayev exhibit and ten album viewers under `assets/alumni/` are standalone pages.

## Boundaries

Museum JavaScript data is trusted executable code reviewed in Git. Never paste unreviewed submissions into modules. Render text with `escapeText` or DOM text nodes. Review identifiers, paths and links separately. The [starter](SCHOOLS.md) reads JSON, validates entries and writes text via DOM APIs. Its filters are shared with the museum, so keep `starter/collection.js` available at that path.

The local server serves approved paths on loopback. There is no application backend. A static museum deployment needs the root HTML, CSS and browser JS, `assets/`, `starter/collection.js` and the header rules in `_headers`. Exclude tooling, Git history and intake folders. Verify the host applies the headers and supports module MIME types. Hash routes share one HTML response. Separate searchable URLs for each story remain future work.


## Standalone build

School settings live in starter/museum.json and records in starter/entries.json. The catalog module checks translations, years, IDs and paths. [The exporter](tools/export-starter.js) writes a fresh allowlisted directory. The museum imports functions from the starter, which has no dependency on the school archive.
