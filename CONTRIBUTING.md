[Русский](CONTRIBUTING.ru.md)

# Contributing

English and Russian are welcome. Start with a small issue describing one task and how to tell when it is fixed. Useful first checks include keyboard focus after a search reset, a mobile layout and a missing source link. For sensitive matters use [private reporting](SECURITY.md).

1. Follow the [setup](README.md) and create a topic branch in your own checkout. Keep changes small. Use fictional fixtures.
2. Run the checks below. Test the affected room at desktop and phone widths, with Tab, Enter and Escape. For archive changes, follow the record to its original and confirm uncertainty notes survive.
3. Open a pull request with the reason, test results, affected rooms and any remaining uncertainty. Mention AI assistance and what you verified yourself. Update English and Russian instructions together.

```sh
npm test
npm run build:starter
npx playwright install chromium
npm run test:browser
```

Node checks parse modules and verify data, image paths, history crops and links. Browser tests launch their own loopback server on port 8173. In CI, Linux also installs Chromium system dependencies.

For a historical correction, give the public exhibit ID and a public source or page reference. Distinguish a transcription from an interpretation. Do not upload new scans, voices, faces or private correspondence in an issue or PR. Read [rights](RIGHTS.md) and the [code of conduct](CODE_OF_CONDUCT.md). Submit original code under [MIT](LICENSE). [Separate terms](NOTICE.md) apply to historical materials.


Check the export with the [school guide](SCHOOLS.md). CI runs the same suite on Windows and Linux, including axe and a tour of every story.
