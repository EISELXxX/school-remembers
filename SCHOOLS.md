[Русский](SCHOOLS.ru.md)

# Try a school collection

[Download the standalone ZIP](https://github.com/EISELXxX/school-remembers/releases/download/starter-v1.0.0/school-remembers-starter.zip) and extract it. Use school-remembers-starter.zip. The automatic GitHub source archives include the full museum. In the folder containing index.html, use Python 3 to start a local server.

```sh
python -m http.server 8001 --bind 127.0.0.1
```

Open [the sample](http://127.0.0.1:8001/). Search for 1984, clear the search and choose Biography. One undated story should remain. Switch to Russian and read its source. Stop with Ctrl+C.

![A fictional example with a year, source and language selector](docs/images/starter.jpg)

## Plan a pilot

1. Keep LICENSE. [MIT](NOTICE.md) includes the original code and the bundled fictional example. Check [rights](RIGHTS.md) for each real addition.
2. In [museum.json](starter/museum.json) set the name and credit line in `name` and `label` for both languages. Choose `en` or `ru` for `defaultLanguage` and a six-digit hex color beginning with # for `accent`.
3. In [entries.json](starter/entries.json), give each record a permanent lowercase `id` with letters a–z, digits and hyphens. Choose `event`, `person` or `exhibit`. Set `year` to an integer or `null` for an unknown date. The list sorts by year, with undated entries last.
4. Give `title`, `summary` and `source` both `en` and `ru` strings. Cite a collection, page or shelf mark. Describe disagreements in the summary. Have someone familiar with the source check both translations.
5. For an approved image or PDF, add a local file such as `media/garden.webp` and set `"media": "media/garden.webp"` on the entry. Use letters, numbers, hyphens or underscores before the extension. JPG, JPEG, PNG, WebP and PDF are supported. A link opens the file. Omit the field for text only. Keep private originals, metadata and consent records outside the web directory.
6. From a [full checkout](README.md), edit starter files and run `npm run build:starter`. It prints a fresh folder under dist and includes only required files and referenced media. Tests assume the original sample. If using the ZIP, check your extracted directory for extra files manually.
7. Review all translations and links. Publish the reviewed folder on a static HTTPS host with index.html at its root. Check on a phone and in a fresh browser. For public indexing, deliberately remove noindex in index.html. Set up a contact for corrections.

There is no upload form, account system or content management service. Editing JSON and copying files are manual steps. Adding languages beyond English and Russian requires changes in `index.html`, `catalog.js` and `main.js`. The Pavlodar wall, viewer and portrait tree are separate exhibits.
