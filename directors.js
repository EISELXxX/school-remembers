import { directorTree } from './director-tree.js';
import { people as historicalDirectors } from './data.js';
import { newDirectors } from './directors-intake.js';
export const directorRoster = [...historicalDirectors, ...newDirectors];
const people = directorRoster;
const number = (n) => String(n).padStart(2, '0');
const count = (index) => number(index + 1) + ' / ' + number(people.length);
import { escapeText as esc } from './html.js';
const full = (p) => p.fullName || `${p.surname} ${p.name}`;
const portrait = (p) => `assets/directors/${p.id}-1000.webp`;
const original = (p) => p.original || `assets/directors/originals/${p.id}.jpg`;
const disputed = (p) => p.note || p.id === 'nurpeisova';
const videoAvailable = (p) =>
  Boolean(
    p?.videoUrl &&
    /^assets\/directors\/[\w/-]+\.mp4$/.test(p.videoUrl) &&
    !p.videoUrl.includes('..'),
  );
function directorVideoButton(p) {
  return videoAvailable(p)
    ? `<button class="dg-video-button" type="button" data-director-video="${esc(p.id)}" aria-haspopup="dialog"><span aria-hidden="true">▶</span> Смотреть историческую реконструкцию</button>`
    : '';
}
export function directorVideo(p) {
  if (!videoAvailable(p)) return '';
  return `<section class="director-video">
  <p class="eyebrow">ИСТОРИЧЕСКАЯ ИИ-РЕКОНСТРУКЦИЯ</p>
  <h2 id="detail-title">${esc(full(p))}</h2>
  <video controls playsinline preload="none" poster="${esc(portrait(p))}" src="${esc(p.videoUrl)}" aria-label="Историческая реконструкция: ${esc(full(p))}" aria-describedby="dg-video-disclosure"></video>
  <p id="dg-video-disclosure">Историческая ИИ-реконструкция. Внешность, голос и речь воссозданы искусственно на основе архивных материалов.</p>
 </section>`;
}
function story(p) {
  return `<p class="dg-tenure">${esc(p.years)} <span>годы руководства${p.original ? '' : ' по стенду'}${disputed(p) ? ' · даты на стенде расходятся' : ''}</span></p>${p.title ? `<h3>${esc(p.title)}</h3>` : ''}<p class="dg-intro">${esc(p.intro)}</p><dl class="dg-facts">${p.facts.map(([date, fact]) => `<div${date ? '' : ' class="dg-undated-fact"'}>${date ? `<dt>${esc(date)}</dt>` : ''}<dd>${esc(fact)}</dd></div>`).join('')}</dl><p class="dg-closing ${p.note ? 'dg-caution' : ''}">${esc(p.closing)}</p>${p.id === 'nurpeisova' ? '<p class="dg-caution">Указанные на стенде сроки пересекаются с периодом Шамиля Ташмагамбетова (1952–1958). Точная последовательность назначений пока неизвестна.</p>' : ''}${directorVideoButton(p)}<div class="dg-sources"><a href="${esc(original(p))}" target="_blank" rel="noopener">Оригинал портрета ↗</a>${p.document || !p.original ? `<a href="${esc(p.document || 'source.html?photo=museum')}" target="_blank" rel="noopener">Документ с биографией ↗</a>` : ''}</div>`;
}
export function directorSpread(p, index = people.indexOf(p)) {
  return `<article class="dg-spread" aria-labelledby="director-title"><figure class="dg-portrait"><a href="${esc(original(p))}" target="_blank" rel="noopener" aria-label="Открыть оригинал портрета: ${esc(full(p))}"><img src="${esc(portrait(p))}" srcset="assets/directors/${esc(p.id)}-480.webp 480w, ${esc(portrait(p))} ${p.id === 'naurazbaev' ? 832 : 1000}w" sizes="(max-width:750px) 90vw, 42vw" alt="${esc(full(p))}" width="1000" height="1500"></a><figcaption><span>${number(index + 1)} / ШКОЛЬНЫЙ АРХИВ</span><span>Открыть архивный снимок ↗</span></figcaption></figure><div class="dg-copy"><p class="eyebrow">${p.current ? 'Действующий директор' : 'ЛИЧНОСТЬ В ИСТОРИИ ШКОЛЫ'}</p><h2 id="director-title" tabindex="-1"><span>${esc(p.surname)}</span>${esc(full(p).replace(p.surname + ' ', ''))}</h2>${story(p)}</div></article>`;
}
export function directors() {
  return `<section class="director-exhibition dg-gallery"><header class="dg-heading"><div><p class="eyebrow">03 / ПОРТРЕТНАЯ ГАЛЕРЕЯ</p><h1>Древо <em>наследия</em></h1></div><p><strong>Те, кто взрастил школу.</strong><br>Десять руководителей, пять эпох.<br>Выберите портрет, чтобы открыть биографию.</p></header>${directorTree(people, { escape: esc, fullName: full, hasVideo: videoAvailable, disputed })}<a class="heritage-return" href="#directors" data-return-tree>↑ Вернуться к древу</a><div id="director-stage">${directorSpread(people[0], 0)}</div><nav class="dg-pagination" aria-label="Переход между портретами"><button type="button" data-director-step="-1">← Предыдущий портрет</button><span data-director-count aria-live="polite">${count(0)}</span><button type="button" data-director-step="1">Следующий портрет →</button></nav><p class="dg-archive-note">В биографиях можно открыть архивные портреты и документы школьного музея.</p></section>`;
}
// Retained for existing data-person links outside the gallery.
export function directorBiography(p) {
  if (!p) return '';
  return `<p class="eyebrow">ДИРЕКТОРА ШКОЛЫ</p><h2 id="detail-title">${esc(full(p))}</h2><div class="dg-modal"><img src="${esc(portrait(p))}" alt="${esc(full(p))}"><div>${story(p)}</div></div><button class="director-return" data-action="close">← К галерее директоров</button>`;
}
export function mountDirectors() {
  const root = document.querySelector('.dg-gallery'),
    stage = root.querySelector('#director-stage'),
    dialog = document.querySelector('#detail-dialog'),
    controller = new AbortController();
  let index = 0;
  const pause = () =>
    document.querySelectorAll('.director-video-dialog video').forEach((v) => v.pause());
  const scrollBehavior = () =>
    matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  root.addEventListener(
    'click',
    (event) => {
      if (event.target.closest('[data-return-tree]')) {
        event.preventDefault();
        const active = root.querySelector('[data-director-select][aria-pressed="true"]');
        active?.focus({ preventScroll: true });
        active?.scrollIntoView({ block: 'center', behavior: scrollBehavior() });
        return;
      }
      const button = event.target.closest('[data-director-select],[data-director-step]');
      if (!button) return;
      pause();
      index = button.dataset.directorSelect
        ? people.findIndex((p) => p.id === button.dataset.directorSelect)
        : (index + Number(button.dataset.directorStep) + people.length) % people.length;
      if (index < 0) return;
      const person = people[index];
      stage.innerHTML = directorSpread(person, index);
      root.querySelectorAll('[data-director-select]').forEach((node) => {
        node.setAttribute('aria-pressed', String(node.dataset.directorSelect === person.id));
      });
      root.querySelector('[data-director-count]').textContent = count(index);
      document.querySelector('#announcer').textContent = full(person);
      stage.querySelector('h2').focus({ preventScroll: true });
      stage.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    },
    { signal: controller.signal },
  );
  dialog.addEventListener('close', pause, { signal: controller.signal });
  return () => {
    pause();
    controller.abort();
  };
}
