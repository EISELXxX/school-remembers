import { readFileSync, mkdirSync, mkdtempSync, copyFileSync, lstatSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateCatalog } from '../starter/catalog.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJSON = (file) => JSON.parse(readFileSync(join(root, 'starter', file), 'utf8'));

// Build from an allowlist. Never copy a whole archive, working tree or media folder.
export function exportStarter(output) {
  const settings = readJSON('museum.json');
  const entries = readJSON('entries.json');
  validateCatalog({ ...settings, entries });
  const pages = [
    'index.html',
    'style.css',
    'catalog.js',
    'collection.js',
    'main.js',
    'museum.json',
    'entries.json',
    'START.txt',
  ];
  const media = new Set(entries.map((e) => e.media).filter(Boolean));
  if (media.size && !lstatSync(join(root, 'starter', 'media')).isDirectory())
    throw Error('Expected a local media directory');
  const sources = [...pages, ...media].map((name) => [join(root, 'starter', name), name]);
  sources.push([join(root, 'LICENSE'), 'LICENSE']);
  for (const [file] of sources)
    if (!lstatSync(file).isFile()) throw Error('Expected a regular file: ' + file);
  mkdirSync(output, { recursive: true });
  // A fresh directory prevents obsolete media from leaking into the next export.
  const destination = mkdtempSync(join(output, 'starter-'));
  if (media.size) mkdirSync(join(destination, 'media'));
  for (const [file, name] of sources) copyFileSync(file, join(destination, name));
  return destination;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(exportStarter(join(root, 'dist')));
}
