import { validateCatalog } from './catalog.js';
import { filterCollection } from './collection.js';

const labels = {
  en: {
    query: 'Search by word or year',
    topic: 'Section',
    all: 'All',
    person: 'Biography',
    exhibit: 'Exhibition',
    event: 'Event',
    undated: 'Undated',
    source: 'Source',
    count: 'Results',
    open: 'Open source file',
  },
  ru: {
    query: 'Поиск по слову или году',
    topic: 'Раздел',
    all: 'Все',
    person: 'Биография',
    exhibit: 'Выставка',
    event: 'Событие',
    undated: 'Дата неизвестна',
    source: 'Источник',
    count: 'Найдено',
    open: 'Открыть файл источника',
  },
};

const $ = (s) => document.querySelector(s);
const language = $('#language'),
  category = $('#category'),
  search = $('input');
function element(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}
function show(catalog) {
  const lang = language.value,
    ui = labels[lang];
  document.documentElement.lang = lang;
  document.title = $('h1').textContent = catalog.name[lang];
  $('#example').textContent = catalog.label[lang];
  $('#find').textContent = ui.query;
  $('#topic').textContent = ui.topic;
  const active = category.value || 'all';
  category.replaceChildren(
    ...['all', 'event', 'person', 'exhibit'].map((key) => new Option(ui[key], key)),
  );
  category.value = active;
  $('#filters').hidden = false;
  const entries = catalog.entries.map((e) => ({
    ...e,
    title: e.title[lang],
    summary: e.summary[lang],
  }));
  const results = filterCollection(entries, { query: search.value, category: active });
  $('[role=status]').textContent = ui.count + ' · ' + results.length;
  $('#stories').replaceChildren(
    ...results.map((e) => {
      const article = element('article', '');
      article.id = 'entry-' + e.id;
      article.append(
        element('small', (e.year ?? ui.undated) + ' / ' + ui[e.category]),
        element('h2', e.title),
        element('p', e.summary),
        element('footer', ui.source + ' · ' + e.source[lang]),
      );
      if (e.media) {
        const link = element('a', ui.open + ' ↗');
        link.href = e.media;
        article.append(link);
      }
      return article;
    }),
  );
}
async function start() {
  const [settings, entries] = await Promise.all(
    ['museum.json', 'entries.json'].map(async (file) => {
      const response = await fetch('./' + file);
      if (!response.ok) throw Error('Cannot load ' + file);
      return response.json();
    }),
  );
  const catalog = validateCatalog({ ...settings, entries });
  language.value = catalog.defaultLanguage;
  catalog.entries.sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity));
  document.documentElement.style.setProperty('--accent', catalog.accent);
  function refresh() {
    show(catalog);
  }
  language.addEventListener('change', refresh);
  category.addEventListener('change', refresh);
  search.addEventListener('input', refresh);
  refresh();
}
start().catch((error) => {
  console.error(error);
  $('[role=status]').textContent =
    'Check museum.json, entries.json and HTTP. / Проверьте museum.json, entries.json и запуск по HTTP.';
});
