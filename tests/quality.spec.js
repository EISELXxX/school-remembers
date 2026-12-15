import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { timelineEntries } from '../timeline-data.js';
import { photos } from '../photos.js';
import { rooms } from '../routes.js';

test('every timeline item offers a working path to an original or the dedicated exhibition', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  // Inspect targets without loading every scan into memory at once.
  await page.route('**/assets/**', (route) => route.abort());
  await page.goto('/#life');
  const cards = page.locator('#timeline-results .time-card');
  await expect(cards).toHaveCount(timelineEntries.length);
  const sources = await cards.evaluateAll((nodes) =>
    nodes.map((card) => {
      const button = card.querySelector('[data-timeline]');
      if (!button) return [card.querySelector('a')?.getAttribute('href')];
      button.click();
      const dialog = document.querySelector('dialog[open]');
      const targets = Array.from(dialog.querySelectorAll('a'), (a) => a.getAttribute('href'));
      dialog.close();
      return targets;
    }),
  );
  for (const targets of sources) {
    expect(targets.length).toBeGreaterThan(0);
    for (const href of targets) {
      const url = new URL(href, page.url());
      expect(url.origin).toEqual(new URL(page.url()).origin);
      if (url.pathname === '/source.html') {
        const id = url.searchParams.get('photo');
        expect(Object.hasOwn(photos, id), href).toBe(true);
      } else {
        expect(href).toMatch(/^(assets\/alumni\/\d+|zhaksybaev)\.html$/);
        const response = await page.request.get(href);
        expect(response.ok(), href).toBe(true);
      }
    }
  }
  expect(errors).toEqual([]);
});

test('the 1963 result loads a decodable preview after filtering, then a full source', async ({
  page,
}) => {
  await page.goto('/#life');
  await page.getByRole('searchbox').fill('Роза Михайловна');
  const result = page.locator('#timeline-results [data-timeline=class-1963]');
  await result.scrollIntoViewIfNeeded();
  const preview = result.locator('image');
  await expect(preview).toHaveAttribute('href', /\.webp$/);
  const decoded = await preview.evaluate(async (el) => {
    const img = new Image();
    img.src = el.getAttribute('href');
    await img.decode();
    return img.naturalWidth > 0;
  });
  expect(decoded).toBe(true);
  await result.click();
  const original = await page.locator('dialog a').first().getAttribute('href');
  const id = new URL(original, page.url()).searchParams.get('photo');
  await page.goto('/' + original);
  await expect(page.locator('#source image')).toHaveAttribute('href', photos[id].src);
  await expect(page.locator('#source image')).not.toHaveAttribute('data-href', /.+/);
});

test('check accessible names, contrast and structure in every room and viewer', async ({
  page,
}) => {
  test.setTimeout(120000);
  const cases = [
    ...rooms.map(([id]) => '/#' + id),
    '/source.html?photo=history21',
    '/zhaksybaev.html',
    '/starter/',
  ];
  for (const url of cases) {
    await test.step(url, async () => {
      await page.goto(url);
      await expect(page.locator('h1')).toBeVisible();
      if (url === '/starter/') await expect(page.locator('article').first()).toBeVisible();
      await expect(page.getByRole('alert')).toHaveCount(0);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect
        .soft(
          violations.map((v) => [v.id, v.nodes[0].target, v.nodes.length]),
          url,
        )
        .toEqual([]);
    });
  }
});

test('an unavailable room gives an accessible recovery path', async ({ page }) => {
  await page.route('**/timeline.js', (route) => route.abort());
  await page.goto('/#life');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('link', { name: 'На главную', exact: true }).click();
  await expect(page.locator('#home-title')).toBeVisible();
});
