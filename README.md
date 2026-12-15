<p align="center"><a href="https://school-remembers-david.pages.dev/"><img src="docs/images/banner.svg" alt="School Remembers · Pavlodar, Kazakhstan" width="100%"></a></p>
<h1 align="center">School Remembers</h1>
<p align="center"><strong>A school history museum and an open-source starter for educational communities</strong></p>
<p align="center">
  <a href="https://school-remembers-david.pages.dev/"><strong>Visit the museum</strong></a> ·
  <a href="README.ru.md">По-русски</a> ·
  <a href="SCHOOLS.md">Build a collection</a> ·
  <a href="CONTRIBUTING.md">Contribute</a> ·
  <a href="NOTICE.md">MIT &amp; archive rights</a>
</p>

Look closely at the **class of 1963** photograph. In the handwriting below it, someone recorded the name of the class teacher, Rosa Mikhailovna. Open the picture in [School life](https://school-remembers-david.pages.dev/#life) and choose **Увеличить оригинал** to read the album page for yourself.

I’m [David Pak](https://github.com/EISELXxX). I started this museum at 17, in 11th grade at Shapyk Shokin School-Gymnasium in Pavlodar, Kazakhstan. I wanted graduates looking for a teacher and students researching a date to be able to check the same source I had in front of me at school.

<p align="center">
  <a href="docs/images/entrance.jpg"><img src="docs/images/entrance.jpg" width="74%" alt="Entrance hall with floating photographs"></a>
  <a href="docs/images/wall-mobile.jpg"><img src="docs/images/wall-mobile.jpg" width="21.4%" alt="Year selector on a phone"></a>
</p>

The project placed **third in a regional competition**. The museum is open to the public. The school plans to use it when welcoming guests of honor and visiting delegations, and during school events.

## A short tour

The museum interface is in Russian, with some archive materials in Kazakh. These screenshots come from the live museum.

| Stop | What to look for |
| --- | --- |
| [History wall](https://school-remembers-david.pages.dev/#history) | Pick one of nine markers from 1938 to 2023. Compare the date on the wall with the date in the event note. |
| [Alumni and school life](https://school-remembers-david.pages.dev/#life) | Search 91 stories by name or year. Filter by topic or decade. Records with uncertain dates have their own section. |
| [Directors](https://school-remembers-david.pages.dev/#directors) | Explore ten biographies across five eras. Six videos are labeled as AI reconstructions of appearance, voice and speech. |
| [Akhat Zhaksybayev](https://school-remembers-david.pages.dev/zhaksybaev) | Visit the writer’s classroom through photographs and two documentary videos. |

<p align="center">
  <a href="docs/images/life-main.jpg"><img src="docs/images/life-main.jpg" width="54%" alt="Class of 1963 in the search results"></a>
  <a href="docs/images/portraits.jpg"><img src="docs/images/portraits.jpg" width="41.75%" alt="Directors across five eras"></a>
</p>

## Engineering decisions

| Question | Implementation |
| --- | --- |
| What if two sources give different dates? | The [wall records](history-wall-data.js) keep marker dates, descriptions, crops and references separate. The booklet and the wall disagree about the school’s move. Both accounts remain visible. |
| Can readers check a caption without downloading every scan? | The [photo registry](photos.js) connects WebP previews to originals. The [viewer](source.js) zooms and rotates without altering a scan. |
| What if someone changes rooms while a module is loading? | The [router](app.js) imports the timeline, wall and gallery on demand. A late response cannot overwrite a visitor’s latest choice. |
| Can another school use the same search? | The [collection functions](starter/collection.js) work with both our timeline and an independent JSON example. |

HTML, CSS and native JavaScript modules run in the browser. Cloudflare Pages hosts the museum. Visitors need no database, build step or API keys. [Architecture and limits](ARCHITECTURE.md)

## Run locally

Use Node.js 22 or newer and npm. The full museum includes about 245 MiB of media. In Windows PowerShell you can use `npm.cmd` for `npm`.

```sh
git clone https://github.com/EISELXxX/school-remembers.git
cd school-remembers
npm ci --ignore-scripts
npm start
```

Open [the museum](http://127.0.0.1:8000/) or [the starter](http://127.0.0.1:8000/starter/). Use HTTP to load the modules. Stop with Ctrl+C.

### For another school

[Download the standalone starter](https://github.com/EISELXxX/school-remembers/releases/download/starter-v1.0.0/school-remembers-starter.zip) · [Deployment guide](SCHOOLS.md)

The fictional school garden collection runs independently of the Pavlodar archive. Set the name, color and language in [museum.json](starter/museum.json). Add events, biographies and exhibits with sources in [entries.json](starter/entries.json). Run `npm run build:starter` for a separate deployment folder. The portrait tree and the interactive wall are still specific to my school.

## Maintenance and contributions

I collect and organize the archive, check captions, design the tour and test the result. ChatGPT and Codex help me with development, review and regression tests. I used Grok and ElevenLabs for the reconstructions. The site runs independently of these services.

For a first contribution, try the [search journey](tests/quality.spec.js) using only the keyboard and [report what happened](https://github.com/EISELXxX/school-remembers/issues/new/choose). Run `npm test`, then `npx playwright install chromium` and `npm run test:browser`. [GitHub Actions](https://github.com/EISELXxX/school-remembers/actions/workflows/checks.yml) runs checks on Windows and Linux.

Next I want to work on captions, screen reader testing and an independent pilot at another school. [Roadmap](ROADMAP.md) · [Changes](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Community](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)

**[MIT](LICENSE) covers the original code and fictional starter.** The school’s photographs, documents, exhibit text, videos, AI reconstructions and screenshots are excluded. [License scope](NOTICE.md) · [Archive review](RIGHTS.md)

Thank you to everyone who wrote names under photographs and kept the albums safe. Those captions still tell us who we are looking at.
