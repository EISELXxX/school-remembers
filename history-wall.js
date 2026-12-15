import { historySupplement } from './history-supplement.js';
import { historyWall, validateHistoryWall } from './history-wall-data.js';
import { archiveImage, displayImage, displayPhoto } from './photos.js';
import { escapeText as esc } from './html.js';
export function wallFragment(
  point,
  wall = historyWall,
  { visual = false, suffix = 'detail' } = {},
) {
  const box = visual ? point.visual?.box : point.crop;
  if (!box) return '';
  const id = `crop-${point.id}-${suffix}`,
    label = visual ? point.visual.caption : `Фрагмент стены: ${point.date}`;
  if (wall === historyWall) {
    const copy = displayImage(point.id + (visual ? '-visual' : ''), {
      css: 'wall-fragment',
      lazy: false,
      label,
    });
    if (copy) return copy;
  }
  return `<svg class="wall-fragment" viewBox="${box.join(' ')}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${esc(id)}"><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}"/></clipPath></defs><image clip-path="url(#${esc(id)})" href="${esc(wall.image.src)}" width="${wall.image.width}" height="${wall.image.height}"/></svg>`;
}
export function history(wall = historyWall) {
  if (!validateHistoryWall(wall)) throw new Error('Invalid historical wall data');
  if (!wall.image)
    return `<section class="collection-view history-view"><div class="history-awaiting"><h1>История школы</h1><p>Раздел ожидает исходный материал.</p></div></section>`;
  const preview = (wall === historyWall && displayPhoto('wall-overview')) || wall.image;
  return `<section class="collection-view history-view"><header class="view-heading"><p class="eyebrow">01 / ИСТОРИЯ ШКОЛЫ · 1938—2023</p><h1>Время проходит.<br><em>История остаётся.</em></h1><p class="section-deck">Хронология по материалам школьного стенда.<br>Здания, выпуски и перемены в жизни школы.</p></header><div class="history-navigation"><p class="eyebrow">ВЫБЕРИТЕ ГОД</p><nav class="wall-years" aria-label="Годы на школьной стене">${wall.points.map((p, i) => `<button data-history-year="${esc(p.id)}" aria-controls="period-${esc(p.id)}" ${i === 0 ? 'aria-current="true"' : ''}>${esc(p.date)}</button>`).join('')}</nav></div><div class="history-reading"><p>Годы на линии взяты со школьного стенда. Даты отдельных событий указаны в карточках.</p><span class="history-desktop-hint">Листайте стену в стороны →</span></div><div class="digital-wall-viewport" tabindex="0" role="region" aria-label="Цифровая хронология школы"><ol class="digital-wall">${wall.points.map((p, i) => `<li class="history-period ${i === 0 ? 'is-active' : ''}" id="period-${esc(p.id)}" data-period="${esc(p.id)}"><div class="history-axis-date"><span class="history-dot" aria-hidden="true"></span><span>${esc(p.date || 'Без даты')}</span></div><article class="history-event" aria-labelledby="title-${esc(p.id)}"><p class="history-event-index">${String(i + 1).padStart(2, '0')} / ИЗ ШКОЛЬНОГО АРХИВА</p>${p.visual ? `<figure><button class="history-photo-button" data-history-photo="${esc(p.id)}" aria-label="Рассмотреть фото: ${esc(p.visual.caption)}">${wallFragment(p, wall, { visual: true, suffix: 'card' })}<span aria-hidden="true">↗</span></button><figcaption>${esc(p.visual.caption)}</figcaption></figure>` : `<div class="history-unknown"><span aria-hidden="true">${esc(p.date || '—')}</span><p>Начало истории.<br>Основание школы.</p></div>`}<h2 id="title-${esc(p.id)}">${esc(p.title)}</h2><p class="history-event-body">${esc(p.body)}</p><button class="history-read" data-history-point="${esc(p.id)}">Подробности и источник <span aria-hidden="true">↗</span></button></article></li>`).join('')}</ol></div>${historySupplement()}<div class="history-source"><div><p class="eyebrow">ПОДЛИННИК / ШКОЛЬНЫЙ МУЗЕЙ</p><h2>Стена, с которой<br><em>всё началось.</em></h2><p>На фотографии виден школьный стенд целиком, с подписями и датами. Расхождения между источниками отмечены в карточках.</p><button class="history-source-open" data-history-original>Рассмотреть оригинальную стену ↗</button></div><button class="history-source-thumb" data-history-original aria-label="Открыть оригинальную фотографию стены"><img src="${esc(preview.src)}" width="${preview.width}" height="${preview.height}" alt="${esc(wall.image.alt)}" loading="lazy"></button></div></section>`;
}
export function historyDetail(point, wall = historyWall, photoOnly = false) {
  return `<p class="eyebrow">ИСТОРИЯ ШКОЛЫ / СТЕНД ${esc(point.date || 'Дата уточняется')}</p><h2 id="detail-title">${esc(point.title)}</h2>${photoOnly && point.visual ? `<figure class="wall-detail">${wallFragment(point, wall, { visual: true, suffix: 'photo' })}<figcaption>${esc(point.visual.caption)}. Фрагмент подлинной стены.</figcaption></figure>` : ''}<p class="modal-intro">${esc(point.body)}</p>${point.note ? `<p class="archive-caution">${esc(point.note)}</p>` : ''}${point.crop && !photoOnly ? `<figure class="wall-detail">${wallFragment(point, wall)}<figcaption>Фрагмент источника. ${esc(point.date)} — отметка шкалы, а не дата всех соседних событий.</figcaption></figure>` : ''}${point.sourceIds.map((id) => `<figure>${archiveImage(id, { lazy: false })}<figcaption><a class="text-link" href="source.html?photo=${encodeURIComponent(id)}" target="_blank" rel="noopener">Рассмотреть источник ↗</a></figcaption></figure>`).join('')}${point.related ? `<p class="history-related-note">Другие материалы на эту тему</p><a class="text-link" href="${esc(point.related.href)}">${esc(point.related.label)} ↗</a>` : ''}<p><a class="text-link" href="${esc(wall.image.src)}" target="_blank" rel="noopener">Полная фотография стены ↗</a></p><button class="history-source-open" data-action="close">← К хронологии</button>`;
}
export function mountHistory(openDialog, wall = historyWall) {
  const root = document.querySelector('.history-view');
  if (!root) return () => {};
  const abort = new AbortController(),
    periods = [...root.querySelectorAll('[data-period]')],
    years = [...root.querySelectorAll('[data-history-year]')];
  const activate = (id) => {
    periods.forEach((p) => p.classList.toggle('is-active', p.dataset.period === id));
    years.forEach((b) => {
      if (b.dataset.historyYear === id) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  };
  root.addEventListener(
    'click',
    (ev) => {
      if (ev.target.closest('[data-history-original]')) {
        openDialog(
          `<p class="eyebrow">ИСТОЧНИК / ШКОЛЬНЫЙ МУЗЕЙ</p><h2 id="detail-title">Подлинная хронологическая стена</h2><p class="modal-intro">Откройте снимок в полном размере, чтобы прочитать мелкие подписи.</p><img class="history-original" src="${esc(wall.image.src)}" alt="${esc(wall.image.alt)}"><a class="text-link" href="${esc(wall.image.src)}" target="_blank" rel="noopener">Открыть оригинал в полном размере ↗</a><p><button class="history-source-open" data-action="close">← К хронологии</button></p>`,
          'history-dialog',
        );
        return;
      }
      const button = ev.target.closest(
        '[data-history-year],[data-history-point],[data-history-photo]',
      );
      if (!button) return;
      const id =
          button.dataset.historyYear || button.dataset.historyPoint || button.dataset.historyPhoto,
        point = wall.points.find((p) => p.id === id);
      if (!point) return;
      activate(id);
      if (button.dataset.historyYear) {
        const period = periods.find((p) => p.dataset.period === id);
        period?.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'nearest',
          inline: 'center',
        });
        return;
      }
      openDialog(
        historyDetail(point, wall, Boolean(button.dataset.historyPhoto)),
        'history-dialog',
      );
    },
    { signal: abort.signal },
  );
  return () => abort.abort();
}
