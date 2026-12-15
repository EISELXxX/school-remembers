import { legendCard } from './legend.js';
import { timelineEntries, categories, selectEntries, groupEntries } from './timeline-data.js';
import { photos, archiveImage, displayImage, loadArchiveImages } from './photos.js';
import { alumni } from './alumni.js';
let state = { category: 'all', decade: 'all', query: '' };

import { escapeText as esc } from './html.js';
function graduatePortrait(p) {
  if (!p.portrait)
    return `<div class="portrait-absent"><span>ШКОЛЬНЫЙ АРХИВ</span><p>Портрет отсутствует<br>на этой странице</p></div>`;
  return displayImage('graduate-' + p.id, { css: 'graduate-portrait', label: p.name, lazy: false });
}
function graduateSources(p) {
  return `${(p.batchPhotos || []).map((id) => `<figure>${archiveImage(id, { lazy: false })}<figcaption><a href="source.html?photo=${encodeURIComponent(photos[id].originalId || id)}" target="_blank" rel="noopener">Страница альбома ↗</a></figcaption></figure>`).join('')}<div class="source-links">${p.sources.map((src, i) => `<a class="button" href="${esc(src.replace('.jpg', '.html'))}" target="_blank" rel="noopener">Архивная страница ${i + 1} ↗</a>`).join('')}</div>`;
}
function openGraduate(id, openDialog) {
  const p = alumni.find((x) => x.id === id);
  if (p)
    openDialog(
      `<p class="eyebrow">ВЫПУСКНИКИ / ${esc(p.year)}</p><div class="graduate-detail-photo">${graduatePortrait(p)}</div><h2 id="detail-title">${esc(p.name)}</h2><h3>${esc(p.title)}</h3><dl class="person-facts">${p.facts.map(([date, fact]) => `<div><dt>${esc(date)}</dt><dd>${esc(fact)}</dd></div>`).join('')}</dl>${p.note ? `<p class="archive-caution">${esc(p.note)}</p>` : ''}<p class="album-note">Источник: школьный альбом. Должности указаны на момент записи.</p>${graduateSources(p)}`,
      'graduate-dialog',
    );
}

const decades = [
  ...new Set(
    timelineEntries.filter((e) => e.year !== null).map((e) => String(Math.floor(e.year / 10) * 10)),
  ),
];
const portrait = (p) =>
  p.portrait
    ? displayImage('graduate-' + p.id, { css: 'archive-image portrait-image', decorative: true })
    : `<div class="type-cover"><span>ИЗ ШКОЛЬНОГО АЛЬБОМА</span><strong>${esc(p.name.split(' ')[0])}</strong><span>Портрет не представлен</span></div>`;
// Wide exhibits are selected from existing records with group or event photographs.
const featured = new Set(['class-1963', 'class-2011', 'nauryz-2012', 'anniversary']);
function card(e, i) {
  if (featured.has(e.id))
    return `<article class="time-card time-card-feature">
    <button class="feature-photo" data-timeline="${esc(e.id)}" aria-labelledby="feature-title-${esc(e.id)}">${archiveImage(e.photoIds[0], { crop: true })}<span aria-hidden="true">Открыть историю <b>↗</b></span></button>
    <div class="feature-copy">
      <div class="time-card-label"><span>${esc(e.date)}</span><span>${categories[e.category]}</span></div>
      <h3 id="feature-title-${esc(e.id)}">${esc(e.title)}</h3>
      <p>${esc(e.summary)}</p>
    </div>
  </article>`;
  const layout =
    e.graduateId || e.category === 'teachers'
      ? 'portrait'
      : e.category === 'press'
        ? 'document'
        : 'scene';
  return `<article class="time-card time-card-${layout}" style="--card-angle:${i % 2 ? 0.55 : -0.55}deg"><div class="time-card-label"><span>${esc(e.date)}</span><span>${categories[e.category]}</span></div><button class="flip-card" data-flip data-title="${esc(e.title)}" aria-expanded="false" aria-label="Перевернуть карточку: ${esc(e.title)}"><span class="flip-inner"><span class="flip-front" aria-hidden="false">${e.graduateId ? portrait(alumni.find((p) => p.id === e.graduateId)) : e.photoIds.length ? archiveImage(e.photoIds[0], { crop: true }) : `<span class="type-cover"><span>${e.category === 'press' ? 'ИЗ ГАЗЕТНОГО АРХИВА' : 'СОХРАНЁННЫЕ СЛОВА'}</span><strong>${esc(e.title)}</strong><span>Читать историю ↗</span></span>`}<span class="flip-hint">На обороте — история <b>↻</b></span></span><span class="flip-back" aria-hidden="true"><span class="back-kicker">ИЗ ШКОЛЬНОГО АРХИВА</span><span class="back-title">${esc(e.title)}</span><span class="back-summary">${esc(e.summary)}</span><span class="back-return">Вернуть карточку ↻</span></span></span></button><h3>${esc(e.title)}</h3>${e.id === 'zhaksybaev' ? '<a class="story-open" href="zhaksybaev.html">Открыть экспозицию <span>↗</span></a>' : `<button class="story-open" data-timeline="${esc(e.id)}" aria-label="Открыть историю: ${esc(e.title)}">Открыть историю <span>↗</span></button>`}</article>`;
}
function results(entries = selectEntries(state)) {
  return entries.length
    ? groupEntries(entries)
        .map(
          (g) =>
            `<section class="decade-section" aria-label="${g.decade === 'undated' ? 'Дата уточняется' : g.decade + '-е годы'}"><div class="decade-marker"><span class="eyebrow">${g.decade === 'undated' ? 'ШКОЛЬНЫЙ АРХИВ' : 'ДЕСЯТИЛЕТИЕ'}</span><h2>${g.decade === 'undated' ? 'Вне<br>даты' : g.decade + '<small>–' + (Number(g.decade) + 9) + '</small>'}</h2><p>${g.decade === 'undated' ? 'Снимки и записи, даты которых пока неизвестны.' : 'Историй в разделе: ' + g.entries.length}</p></div><div class="decade-cards">${g.entries.map(card).join('')}</div></section>`,
        )
        .join('')
    : `<div class="timeline-empty"><h2>Ничего не найдено.</h2><p>Попробуйте другое имя, год или раздел.</p><button data-reset-timeline>Сбросить фильтры ↗</button></div>`;
}
export function timeline() {
  state = { category: 'all', decade: 'all', query: '' };
  return `<div class="timeline-view"><section class="timeline-intro"><div class="timeline-intro-copy"><p class="eyebrow">02 / ВЫПУСКНИКИ И ШКОЛЬНАЯ ЖИЗНЬ</p><h1>Время идёт.<br><em>Память остаётся.</em></h1><p class="timeline-deck">Истории учеников и учителей,<br>школьные события и газетные вырезки.</p><button class="timeline-start" data-scroll-timeline>Листать время <span>↓</span></button></div><button class="timeline-hero-photo" data-timeline="class-1963">${archiveImage('history21', { crop: true, lazy: false })}<span>ИЗ АЛЬБОМА <b>Выпуск 1963</b><i>↗</i></span></button><div class="timeline-intro-bottom"><span>1946 — 2017<br><small>ГОДЫ НА АРХИВНЫХ МАТЕРИАЛАХ</small></span><p>Переворачивайте карточки, чтобы читать истории.<br>В подробностях можно открыть страницы альбомов и газет.</p></div></section>${legendCard()}<section class="timeline-tools" aria-label="Выбор историй"><div class="timeline-filter-row"><div class="timeline-categories" aria-label="Темы">${Object.entries(
    categories,
  )
    .map(
      ([id, label]) =>
        `<button data-category="${id}" aria-pressed="${id === 'all'}">${label}</button>`,
    )
    .join(
      '',
    )}</div><label class="timeline-search"><span class="sr-only">Найти имя, событие или год</span><input type="search" placeholder="Имя, событие, год" aria-label="Найти имя, событие или год"></label></div><div class="timeline-decades" aria-label="Десятилетия"><button data-decade="all" aria-pressed="true">Все годы</button>${decades.map((d) => `<button data-decade="${d}" aria-pressed="false">${d}-е</button>`).join('')}<button data-decade="undated" aria-pressed="false">Дата уточняется</button></div><label class="timeline-period"><span>Период</span><select aria-label="Период"><option value="all">Все годы</option>${decades.map((d) => `<option value="${d}">${d}-е</option>`).join('')}<option value="undated">Дата уточняется</option></select></label><div class="timeline-status"><span id="timeline-count" role="status">Найдено историй: ${timelineEntries.length}</span><button data-reset-timeline>Сбросить</button></div></section><div id="timeline-results">${results()}</div><section class="timeline-ending"><span class="eyebrow">ПРОДОЛЖЕНИЕ СЛЕДУЕТ</span><h2>Следующая страница —<br><em>наша с вами.</em></h2><p>Коллекция пополняется. Новые снимки появятся в архиве, когда удастся установить, кто и что на них запечатлён.</p><a href="#directors">К древу директоров ↗</a><a href="#home">Вернуться в пространство памяти ↗</a></section></div>`;
}
export function mountTimeline(openDialog) {
  const root = document.querySelector('.timeline-view');
  if (!root) return () => {};
  const abort = new AbortController();
  let observer;
  const entrance =
    typeof IntersectionObserver === 'function' &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
      ? new IntersectionObserver(
          (items, watcher) => {
            for (const item of items)
              if (item.isIntersecting) {
                item.target.classList.add('has-entered');
                watcher.unobserve(item.target);
              }
          },
          { threshold: 0.12 },
        )
      : null;
  const watchCards = () =>
    root.querySelectorAll('.time-card').forEach((card) => entrance?.observe(card));
  const period = root.querySelector('.timeline-period select');
  period.addEventListener(
    'change',
    () => {
      state.decade = period.value;
      refresh();
    },
    { signal: abort.signal },
  );
  const refresh = () => {
    observer?.disconnect();
    entrance?.disconnect();
    const entries = selectEntries(state);
    root.querySelector('#timeline-results').innerHTML = results(entries);
    root.querySelector('#timeline-count').textContent = 'Найдено историй: ' + entries.length;
    root
      .querySelectorAll('[data-category]')
      .forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.category === state.category)),
      );
    root
      .querySelectorAll('[data-decade]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.decade === state.decade)));
    period.value = state.decade;
    observer = loadArchiveImages(root);
    watchCards();
  };
  root.addEventListener(
    'click',
    (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-flip')) {
        const flipped = b.classList.toggle('is-flipped');
        b.setAttribute('aria-expanded', String(flipped));
        b.setAttribute(
          'aria-label',
          flipped
            ? 'Вернуть карточку. ' +
                b.dataset.title +
                '. ' +
                b.querySelector('.back-summary').textContent
            : 'Перевернуть карточку: ' + b.dataset.title,
        );
        b.querySelector('.flip-front').setAttribute('aria-hidden', String(flipped));
        b.querySelector('.flip-back').setAttribute('aria-hidden', String(!flipped));
      }
      if (b.dataset.category) {
        state.category = b.dataset.category;
        refresh();
      }
      if (b.dataset.decade) {
        state.decade = b.dataset.decade;
        refresh();
      }
      if (b.hasAttribute('data-reset-timeline')) {
        state = { category: 'all', decade: 'all', query: '' };
        const input = root.querySelector('input');
        input.value = '';
        refresh();
        if (!b.isConnected) input.focus();
      }
      if (b.hasAttribute('data-scroll-timeline'))
        root
          .querySelector('.timeline-tools')
          .scrollIntoView({
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
      if (b.dataset.timeline) {
        const e = timelineEntries.find((x) => x.id === b.dataset.timeline);
        if (!e) return;
        if (e.graduateId) {
          openGraduate(e.graduateId, openDialog);
          return;
        }
        openDialog(
          `<p class="eyebrow">${categories[e.category]} / ${esc(e.date)}</p><h2 id="detail-title">${esc(e.title)}</h2><p class="modal-intro">${esc(e.summary)}</p>${e.details ? `<dl class="person-facts">${e.details.map(([d, t]) => `<div><dt>${esc(d)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>` : ''}${e.note ? `<p class="archive-caution">${esc(e.note)}</p>` : ''}${e.sourceIds ? `<p>${e.sourceIds.map((id) => `<a href="source.html?photo=${encodeURIComponent(id)}" target="_blank" rel="noopener">Открыть документ ↗</a>`).join(' · ')}</p>` : ''}<div class="history-sources">${e.photoIds.map((id, i) => `<figure>${archiveImage(id, { lazy: false })}<figcaption>Архивная страница ${i + 1} <a href="source.html?photo=${encodeURIComponent(photos[id]?.originalId || id)}" target="_blank" rel="noopener">Увеличить оригинал ↗</a></figcaption></figure>`).join('')}</div><p class="album-note">Источник: школьный архив. Сведения приведены на момент записи.</p>`,
          'history-dialog',
        );
      }
    },
    { signal: abort.signal },
  );
  root.querySelector('input').addEventListener(
    'input',
    (e) => {
      state.query = e.target.value;
      refresh();
    },
    { signal: abort.signal },
  );
  observer = loadArchiveImages(root);
  watchCards();
  return () => {
    abort.abort();
    observer?.disconnect();
    entrance?.disconnect();
  };
}
