import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { rooms, resolveRoute } from '../routes.js';
import { photos, archiveImage, imageBox, imageTransform } from '../photos.js';
import { displayCopies } from '../photo-display-data.js';
import { alumni } from '../alumni.js';
import { historyWall, validateHistoryWall } from '../history-wall-data.js';
import { timelineEntries, selectEntries, groupEntries, categories } from '../timeline-data.js';
import { directorRoster, directorSpread, directorVideo, directors } from '../directors.js';
import { escapeText } from '../html.js';
import { validateCatalog } from '../starter/catalog.js';
import { filterCollection } from '../starter/collection.js';

const read = (file) => readFileSync(file, 'utf8');
function asset(file) {
  assert.match(file, /^assets\/[\w()./-]+$/);
  assert.ok(!file.includes('..') && statSync(file).size > 0, file);
}
function unique(entries) {
  assert.equal(new Set(entries.map((e) => e.id)).size, entries.length);
  for (const e of entries) assert.match(e.id, /^[a-z0-9_-]+$/i);
}

test('every browser module parses', () => {
  for (const root of ['.', 'starter', 'tools']) {
    for (const name of readdirSync(root).filter((n) => n.endsWith('.js'))) {
      const r = spawnSync(process.execPath, ['--check', root + '/' + name], { encoding: 'utf8' });
      assert.equal(r.status, 0, r.stderr);
    }
  }
});

test('routes, historic bookmarks and unknown fragments', () => {
  for (const [id] of rooms) assert.equal(resolveRoute('#' + id), id);
  for (const id of ['#graduates', '#wall']) assert.equal(resolveRoute(id), 'life');
  for (const id of ['#people', '#collection']) assert.equal(resolveRoute(id), 'directors');
  for (const id of ['', '#unknown', '#constructor', '#__proto__'])
    assert.equal(resolveRoute(id), 'home');
  assert.equal(archiveImage('constructor'), '');
  assert.equal(escapeText('А & "Б" <в>'), 'А &amp; &quot;Б&quot; &lt;в&gt;');
});

test('every display copy and original resolves to a local file', () => {
  for (const [id, p] of Object.entries(photos)) {
    asset(p.src);
    assert.ok(p.width > 0 && p.height > 0 && p.label, id);
    if (p.originalId) assert.ok(Object.hasOwn(photos, p.originalId), id);
    assert.ok(archiveImage(id, { original: true }).includes(p.src), id);
  }
  for (const [path, w, h] of Object.values(displayCopies)) {
    asset(path);
    assert.ok(w > 0 && h > 0, path);
  }
  for (const key of ['home-album', 'home-portrait', 'home-group', 'home-album06', 'home-album08'])
    assert.ok(displayCopies[key]);
});

test('rotation swaps bounds, crops stay in display coordinates', () => {
  const p = { width: 120, height: 60, rotate: -90, crop: [0, 1, 10, 12] };
  assert.equal(imageBox(p), '0 0 60 120');
  assert.equal(imageBox(p, true), '0 1 10 12');
  assert.equal(imageTransform(p), 'matrix(0 -1 1 0 0 120)');
  assert.equal(imageTransform({ ...p, rotate: 180 }), 'matrix(-1 0 0 -1 120 60)');
});

test('story sources, graduate pages and wall references are present', () => {
  unique(timelineEntries);
  unique(alumni);
  for (const e of timelineEntries) {
    assert.ok(e.title && e.summary && Object.hasOwn(categories, e.category), e.id);
    assert.ok(Number.isInteger(e.year) || e.year === null, e.id);
    for (const id of [...e.photoIds, ...(e.sourceIds || [])])
      assert.ok(Object.hasOwn(photos, id), id);
    if (e.graduateId) assert.ok(alumni.some((p) => p.id === e.graduateId));
  }
  for (const p of alumni) {
    if (p.portrait) assert.ok(displayCopies['graduate-' + p.id], p.id);
    for (const id of p.batchPhotos || []) assert.ok(photos[id], id);
    for (const path of p.sources) {
      asset(path);
      asset(path.replace('.jpg', '.html'));
    }
  }
  assert.ok(validateHistoryWall(historyWall));
  asset(historyWall.image.src);
  for (const p of historyWall.points) for (const id of p.sourceIds) assert.ok(photos[id], id);
});

test('filters compose, preserve undated stories and support Cyrillic', () => {
  assert.deepEqual(
    selectEntries({ category: 'life', query: '  РОЗА  Михайловна ', decade: '1960' }).map(
      (e) => e.id,
    ),
    ['class-1963'],
  );
  assert.equal(selectEntries({ query: '1963', decade: '1950', category: 'life' }).length, 0);
  const groups = groupEntries(timelineEntries);
  assert.deepEqual(
    groups.flatMap((g) => g.entries),
    timelineEntries,
  );
  assert.deepEqual(groups.at(-1).entries, selectEntries({ decade: 'undated' }));
  assert.ok(groups.at(-1).entries.every((e) => e.year === null));
  assert.equal(
    filterCollection([{ title: 'Шөкин', summary: 'Приём' }], { query: 'прием' }).length,
    1,
  );
});

test('all directors have tree nodes, sources and labeled reconstructions where available', () => {
  unique(directorRoster);
  const tree = directors();
  for (const p of directorRoster) {
    assert.ok(tree.includes('data-director-select="' + p.id + '"'));
    asset('assets/directors/' + p.id + '-480.webp');
    asset('assets/directors/' + p.id + '-1000.webp');
    for (const [, path] of directorSpread(p).matchAll(/(?:src|href)="(assets\/[^"]+)"/g))
      asset(path);
    if (p.videoUrl) {
      asset(p.videoUrl);
      assert.match(directorVideo(p), /ИИ-реконструкция/);
    } else assert.equal(directorVideo(p), '');
  }
  for (const [, path] of read('zhaksybaev.html').matchAll(/(?:src|href|poster)="(assets\/[^"]+)"/g))
    asset(path);
});

test('starter validates translations, IDs, local media and provenance', () => {
  const c = validateCatalog({
    ...JSON.parse(read('starter/museum.json')),
    entries: JSON.parse(read('starter/entries.json')),
  });
  for (const e of c.entries) if (e.media) assert.ok(statSync('starter/' + e.media).size);
  const first = c.entries[0];
  for (const change of [
    { year: '1984' },
    { media: '../photo.jpg' },
    { media: 'https://example.org/a.jpg' },
    { source: { en: 'missing' } },
    { category: 'new' },
  ]) {
    assert.throws(() => validateCatalog({ ...c, entries: [{ ...first, ...change }] }));
  }
  assert.throws(() => validateCatalog({ ...c, entries: [first, first] }));
});
