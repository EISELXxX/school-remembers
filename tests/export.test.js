import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { exportStarter } from '../tools/export-starter.js';

test('export includes every starter dependency and the license without copying the school archive', (t) => {
  const base = mkdtempSync(join(tmpdir(), 'museum-export-'));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const dir = exportStarter(base);
  const files = readdirSync(dir);
  assert.deepEqual(files.sort(), [
    'LICENSE',
    'START.txt',
    'catalog.js',
    'collection.js',
    'entries.json',
    'index.html',
    'main.js',
    'museum.json',
    'style.css',
  ]);
  assert.equal(readFileSync(join(dir, 'LICENSE'), 'utf8'), readFileSync('LICENSE', 'utf8'));
  for (const file of files.filter((name) => /\.(html|js)$/.test(name))) {
    const source = readFileSync(join(dir, file), 'utf8');
    assert.doesNotMatch(source, /assets\/|\.\.\//);
    for (const [, target] of source.matchAll(/(?:from |src=|href=)['"](?:\.\/)?([\w.-]+)['"]/g))
      assert.ok(files.includes(target), target);
  }
});

test('local documentation and screenshot links point to existing paths', () => {
  const docs = readdirSync('.').filter((name) => name.endsWith('.md'));
  for (const doc of docs) {
    const content = readFileSync(doc, 'utf8');
    for (const [, path] of content.matchAll(/(?:\]\(|(?:src|href)=")([^")]+)[")]/g)) {
      if (path.startsWith('#') || /^https?:/.test(path)) continue;
      const local = decodeURIComponent(path.split('#')[0]);
      let folder = '.';
      for (const part of local.split('/').filter(Boolean)) {
        assert.ok(readdirSync(folder).includes(part), doc + ' → ' + local);
        folder = join(folder, part);
      }
    }
  }
});
