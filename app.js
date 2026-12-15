import { rooms, resolveRoute, modeForRoute } from './routes.js';
import { displayCopies } from './photo-display-data.js';
const $ = (s) => document.querySelector(s),
  main = $('#main'),
  dialog = $('#detail-dialog');
let trigger = null;
let focusMainAfterMenu = false;

let cleanup = () => {};
let generation = 0;
let gallery;
const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  close: 'm6 6 12 12M6 18 18 6',
  menu: 'M4 8h16M4 16h16',
  pause: 'M8 5v14M16 5v14',
  play: 'm9 5 10 7-10 7Z',
};
const icon = (n, c = '') =>
  `<svg class="icon ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n] || paths.arrow}"/></svg>`;
const num = (n) => String(n).padStart(2, '0');

function atmosphere() {
  return `<div class="memory-space" aria-hidden="true"><div class="light-beam"></div><div class="dust"></div>${[displayCopies['home-album'][0], displayCopies['home-portrait'][0], displayCopies['home-group'][0], displayCopies['home-album06'][0], 'assets/directors/baitasov-480.webp', displayCopies['home-album08'][0], 'assets/directors/nurpeisova-480.webp', 'assets/directors/tashmagambetov-480.webp'].map((src, i) => `<div class="floating-memory memory-${i}"><img src="${src}" alt="" decoding="async" fetchpriority="low"></div>`).join('')}</div>`;
}
function home() {
  return `<div class="immersive-home"><section class="memory-hero" aria-labelledby="home-title">${atmosphere()}<div class="hero-vignette"></div><div class="memory-copy"><p class="eyebrow">ШКОЛА. ЛЮДИ. ИСТОРИЯ.</p><h1 id="home-title">Живая<br><em>память</em></h1><div class="gold-rule"><span>✧</span></div><p class="hero-description">Школьный архив Павлодара.<br>Фотографии, документы и судьбы.</p><a class="enter-link" href="#life">Листать время ${icon('arrow')}</a></div><div class="hero-edge"><span>ШКОЛА ПОМНИТ<br><small>ЦИФРОВОЙ МУЗЕЙ</small></span><button data-action="motion" aria-pressed="false">${icon('pause')}<span>Остановить движение</span></button></div></section><section class="museum-chapters"><div class="chapter-intro"><p class="eyebrow">СОХРАНИТЬ. ВСПОМНИТЬ. ПЕРЕДАТЬ.</p><h2>За каждой фотографией —<br><em>чья-то жизнь.</em></h2><p>Учителя и выпускники, школьные будни и праздники.<br>Истории школы № 9 в фотографиях и документах.</p></div><a class="chapter-door" href="#history"><span class="chapter-number">01 / ИСТОРИЯ ШКОЛЫ</span><h3>История на<br>школьной стене</h3><span class="text-link">Хронологическая стена ${icon('arrow')}</span></a><a class="chapter-door" href="#life"><span class="chapter-number">02 / ВЫПУСКНИКИ И ШКОЛЬНАЯ ЖИЗНЬ</span><h3>Люди, события<br>и школьные годы</h3><span class="text-link">Хронологическая лента ${icon('arrow')}</span></a><a class="chapter-door" href="#directors"><span class="chapter-number">03 / ДИРЕКТОРА</span><h3>Те, кто<br>вёл школу</h3><span class="text-link">Стена директоров ${icon('arrow')}</span></a></section></div>`;
}

function museumFooter(mode) {
  const index = rooms.findIndex((r) => r[0] === mode),
    next = rooms[(index + 1) % rooms.length];
  return `<section class="museum-passage"><div><p class="eyebrow">ПРОДОЛЖИТЬ ЗНАКОМСТВО</p><a href="#${next[0]}"><span>${num((index + 1) % rooms.length)} / ${next[1]}</span> ↗</a></div><p>Одна школа.<br>Множество историй.</p></section><footer class="museum-footer"><a href="#home">школа помнит</a><span>Школа № 9 · Павлодар<br>Цифровой музей школьной памяти</span><nav aria-label="Разделы в подвале">${rooms.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav></footer>`;
}
function about() {
  return `<section class="about-view"><div class="view-heading"><p class="eyebrow">04 / О ЦИФРОВОМ МУЗЕЕ</p><h1>Сохранить.<br><em>Передать дальше.</em></h1><p class="section-deck">Фотографии, имена и истории людей,<br>связанных с нашей школой.</p></div><div class="about-columns"><h2>Школа помнит.</h2><div><p>Цифровой музей сохраняет фотографии, имена и истории людей, связанных со школой. В основу экспозиции легли школьные альбомы и документы.</p><p>В хронологии собраны школьные события, биографии выпускников и газетные публикации. В разделе «Директора» можно прочитать о руководителях школы.</p><p class="album-note">Источник материалов — школьный архив. Страницы альбомов и газет можно открыть в карточках.</p></div></div></section>`;
}

const pages = {
  history: () => import('./history-wall.js').then((m) => [m.history, m.mountHistory]),
  life: () => import('./timeline.js').then((m) => [m.timeline, m.mountTimeline]),
  directors: () =>
    import('./directors.js').then((m) => {
      gallery = m;
      return [m.directors, m.mountDirectors];
    }),
};

async function render() {
  const current = ++generation;
  cleanup();
  cleanup = () => {};
  if (dialog.open) dialog.close();
  const route = resolveRoute(location.hash);
  const mode = modeForRoute(route);
  document.body.dataset.mode = mode;
  const title = route === 'home' ? 'Школа помнит' : rooms.find(([id]) => id === route)[1];
  document.title = title + ' — цифровой музей';
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
    if (a.dataset.nav === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  main.setAttribute('aria-busy', 'true');
  main.innerHTML = '<p class="room-status">Загрузка раздела…</p>';
  try {
    const [view, mount] = pages[route] ? await pages[route]() : [route === 'about' ? about : home];
    // A second navigation can finish while the previous import is pending.
    if (current !== generation) return;
    main.innerHTML = view() + museumFooter(route);
    if (mount) cleanup = mount(openDialog);
  } catch (error) {
    if (current !== generation) return;
    console.error(error);
    main.innerHTML =
      '<div role="alert" class="room-status">Не удалось открыть раздел. <a href="./">На главную</a> · <button data-action="reload">Обновить страницу</button></div>';
  }
  main.removeAttribute('aria-busy');
  window.scrollTo(0, 0);
  if (focusMainAfterMenu || current > 1) {
    main.focus({ preventScroll: true });
    focusMainAfterMenu = false;
  }
  $('#announcer').textContent = document.title;
}
function openDialog(html, cls = '') {
  trigger = document.activeElement;
  $('#detail-content').innerHTML = html;
  dialog.className = cls;
  document.body.classList.add('dialog-open');
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button,a');
  if (!t) return;
  if (t.classList.contains('skip-link')) {
    e.preventDefault();
    main.focus();
    return;
  }
  if (t.matches('a[href^="#"]') && dialog.open) {
    if (dialog.classList.contains('navigation-dialog') && t.hash !== location.hash) {
      focusMainAfterMenu = true;
      trigger = null;
    }
    dialog.close();
  }
  if (t.dataset.directorVideo && gallery) {
    const content = gallery.directorVideo(
      gallery.directorRoster.find((p) => p.id === t.dataset.directorVideo),
    );
    if (content) openDialog(content, 'director-video-dialog');
    return;
  }
  switch (t.dataset.action) {
    case 'reload':
      location.reload();
      break;
    case 'motion': {
      const paused = $('.memory-hero').classList.toggle('motion-paused');
      t.setAttribute('aria-pressed', String(paused));
      t.innerHTML =
        icon(paused ? 'play' : 'pause') +
        '<span>' +
        (paused ? 'Продолжить движение' : 'Остановить движение') +
        '</span>';
      break;
    }
    case 'close':
      dialog.close();
      break;
    case 'menu': {
      const active = resolveRoute(location.hash);
      openDialog(
        `<p class="eyebrow">ЦИФРОВОЙ МУЗЕЙ</p><h2 id="detail-title">Разделы музея</h2><nav class="menu-links" aria-label="Разделы музея">${rooms.map(([id, label], i) => `<a href="#${id}" ${active === id ? 'aria-current="page"' : ''}><span aria-hidden="true">${num(i + 1)}</span><strong>${label}</strong>${icon('arrow')}</a>`).join('')}</nav>`,
        'navigation-dialog',
      );
      break;
    }
  }
});

dialog.addEventListener('close', () => {
  if (dialog.classList.contains('director-video-dialog')) {
    $('#detail-content').querySelector('video')?.pause();
    $('#detail-content').replaceChildren();
  }
  document.body.classList.remove('dialog-open');
  if (trigger?.isConnected) trigger.focus();
});
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    dialog.close();
});
$('.mobile-menu').innerHTML = '<span>Разделы</span>' + icon('menu');
$('.dialog-close').innerHTML = icon('close');
window.addEventListener('hashchange', render);
render();
