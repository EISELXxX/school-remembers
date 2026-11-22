# School Remembers

**A digital museum of my school in Pavlodar, Kazakhstan**

[Visit the museum ↗](https://school-remembers-david.pages.dev/)

![The timeline wall in the school museum, with historical photographs and dates from 1938 to 2023](assets/archive-display/wall-overview.webp)

_The timeline wall at my school was the starting point for the online exhibit._

## Why I built it

I'm David, an 11th-grade student at Shapyk Shokin School-Gymnasium in Pavlodar. When I started working with our school archive, I wanted students and graduates to be able to find a photograph, learn who was in it, and read the original caption for themselves. I built **School Remembers** to make that possible online.

I presented the museum at a regional competition and placed **third**.

## What you can explore

| Exhibit | What you'll find |
| --- | --- |
| School History | An interactive version of the museum's timeline wall. Select a year to see the relevant photo and source notes. |
| Alumni and School Life | 91 stories about students, teachers, school events, and newspaper articles, with search and filters by topic and decade. |
| School Directors | Ten school leaders across five eras, with biographies, archive references, and six clearly labeled AI video reconstructions. |
| Akhat Zhaksybayev | A dedicated exhibit about a writer and graduate of the school, with photographs and documentary footage. |

The photo of the **class of 1963** shows how the museum works. The handwritten caption names the class teacher, Rosa Mikhailovna. You can open the original album page and zoom in to read it yourself. Where archive sources disagree about dates, the exhibit marks the uncertainty.

## My role and the tools I used

I collected and sorted the archive material, checked captions and dates against the sources, planned the exhibits, and decided how visitors would move through them. I used **ChatGPT Work** to help build the site and iterated on the layout and features by testing the results myself.

I used **Grok** for the video reconstructions and **ElevenLabs** for voice generation. The site labels the reconstructed appearance, voice, and speech so visitors can distinguish them from archival photos and documentary footage.

The museum runs on **HTML, CSS, and JavaScript** and is hosted on **Cloudflare Pages**. I kept the display copies separate from the original scans so visitors can browse the exhibits and still open the source material at full size.

## Run it locally

With Python 3 installed, run this from the repository folder and open [localhost:8000](http://localhost:8000).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

The museum interface is primarily in Russian and includes Kazakh-language archive materials. The photographs and documents come from the school archive, with source notes throughout the exhibits.
