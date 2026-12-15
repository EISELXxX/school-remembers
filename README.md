[Русский](README.ru.md)

[![School Remembers · A digital museum of school history in Pavlodar, Kazakhstan](docs/images/banner.svg)](https://school-remembers-david.pages.dev/)

# School Remembers · Школа помнит

**My school uses this digital museum to introduce visiting guests to its history.** You can follow the same tour from home, open the albums and read the handwritten captions.

[Visit the museum](https://school-remembers-david.pages.dev/) · [Start with the history wall](https://school-remembers-david.pages.dev/#history) · [Try the sample for other schools](SCHOOLS.md)

## A name under a photograph

I’m David Pak. I started this project at 17, in 11th grade at Shapyk Shokin School-Gymnasium in Pavlodar, Kazakhstan. One detail I like to show visitors is on the **class of 1963** photograph. The handwritten caption names the class teacher, Rosa Mikhailovna. Go to [school life](https://school-remembers-david.pages.dev/#life), open the class picture, then choose **Увеличить оригинал** to read the page for yourself.

That small step explains why I built the museum. A graduate looking for a teacher, a student working on local history and a guest visiting the school can all check the same piece of evidence. If the wall and a booklet give different dates, I want readers to see both.

I presented School Remembers at a regional competition, where it placed **third**. The part I care about most is that the school continues to use it when welcoming guests.

## Take a short tour

| Stop | What to try |
| --- | --- |
| [History wall](https://school-remembers-david.pages.dev/#history) | Pick one of nine markers from 1938 to 2023. Compare the date on the wall with the date in the event note. |
| [Alumni and school life](https://school-remembers-david.pages.dev/#life) | Search 91 stories by name or year. Filter by topic or decade. Records with uncertain dates have their own section. |
| [Directors](https://school-remembers-david.pages.dev/#directors) | Explore ten biographies across five eras. Six videos are labeled as AI reconstructions of appearance, voice and speech. |
| [Akhat Zhaksybayev](https://school-remembers-david.pages.dev/zhaksybaev) | Visit the writer’s classroom through photographs and two documentary videos. |

The main interface is in Russian. Some archival materials are in Kazakh. These screenshots show the history controls and the project introduction in the local build.

[![Year selector on the history wall](docs/images/history.jpg)](https://school-remembers-david.pages.dev/#history)
[![About the museum and its sources](docs/images/about.jpg)](https://school-remembers-david.pages.dev/#about)

## Run the museum

Use Node.js 22 or newer and npm. The first checkout includes about 245 MiB of media.

```sh
git clone https://github.com/EISELXxX/school-remembers.git
cd school-remembers
npm ci --ignore-scripts
npm start
```

Open [the museum](http://127.0.0.1:8000/) or [the fictional bilingual collection](http://127.0.0.1:8000/starter/). Use HTTP so the browser can load JavaScript modules. No account, API key, database or build step is required. See [contributing](CONTRIBUTING.md) for tests.

## How it works

HTML, CSS and native JavaScript modules run in the browser. The router loads each room on demand. The archive links lightweight WebP previews to source images. Cloudflare Pages serves the live museum. [Architecture and data flow](ARCHITECTURE.md)

For another school, start with [the small JSON example](SCHOOLS.md). It shares search and filtering with the museum and contains only fictional records. The full history wall and directors’ tree are specific to our school. **Reuse permissions are pending**. [Read the rights note](RIGHTS.md) before adapting or publishing anything.

## My role and acknowledgements

I came up with the project, collected and organized the archive, checked captions and dates, designed the tour and tested it. I maintain this repository. ChatGPT and Codex helped me implement features, review code, write tests and prepare documentation. I used Grok for video reconstructions and ElevenLabs for voice generation. Visitors do not need any of these services.

Thank you to the people who kept the albums, wrote down names and preserved the school records. Their work makes the original sources available to the next class.

## Working together

I’m prioritizing a rights review, keyboard and caption improvements, and a small pilot with another school. [Three-month roadmap](ROADMAP.md) · [Changes](CHANGELOG.md)

[Contribute](CONTRIBUTING.md) · [Community expectations](CODE_OF_CONDUCT.md) · [Report a concern privately](SECURITY.md)

I propose MIT for verified original software after rights review. No open-source license has been granted yet. Photographs, documents, text, recordings and AI reconstructions have separate rights.
