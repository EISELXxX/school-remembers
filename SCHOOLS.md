[Русский](SCHOOLS.ru.md)

# Try a school collection

[Run the project](README.md) and visit [the starter](http://127.0.0.1:8000/starter/). Search for `1984`, choose Biography or switch to Русский. The demonstration contains invented material. It needs only the six files in [starter/](starter/), served together over HTTP.

![A fictional example with a year, source and language selector](docs/images/starter.jpg)

## Plan a pilot

1. Start with fictional records. Before adapting or distributing the software, obtain permission under the [rights policy](RIGHTS.md). Keep the original museum and its archive out of your school’s package.
2. Use a separate working copy of `starter/`. Change `name.en`, `name.ru` and `accent` (six hex digits after `#`) in [museum.json](starter/museum.json). Keep the filename. Check the accent on a projector and a phone.
3. Give each record a permanent lowercase `id` with letters a–z, digits and hyphens. Choose `event`, `person` or `exhibit`. Set `year` to an integer or `null` for an unknown date. The list sorts by year, with undated entries last.
4. Give `title`, `summary` and `source` both `en` and `ru` strings. Cite a collection, page or shelf mark. Describe disagreements in the summary. Have someone familiar with the source check both translations.
5. For an approved image or PDF, add a local file such as `media/garden.webp` and set `"media": "media/garden.webp"` on the entry. Use letters, numbers, hyphens or underscores before the extension. JPG, JPEG, PNG, WebP and PDF are supported. A link opens the file. Omit the field for text only. Keep private originals, metadata and consent records outside the web directory.
6. Run `npm test` on the repository example before extraction. In your separate copy, use `python -m http.server 8001 --bind 127.0.0.1` with Python 3 from inside the starter directory. Check both languages, every file, search and a narrow screen. Invalid catalog data shows a message and a console diagnostic.
7. Once rights and permissions are in place, publish only the reviewed folder on a static HTTPS host. Check its root URL in a fresh browser. Keep a local backup and agree who handles corrections.

There is no upload form, account system or content management service. Editing JSON and copying files are manual steps. Adding languages beyond English and Russian requires changes in `index.html`, `catalog.js` and `main.js`. The Pavlodar wall, viewer and portrait tree are separate exhibits.
