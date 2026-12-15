import { test as base, expect } from '@playwright/test';
const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await use(page);
    expect(errors).toEqual([]);
  },
});

test('landing page postpones archive data and supports keyboard navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#home-title')).toBeVisible();
  expect(
    await page.evaluate(() =>
      performance.getEntriesByType('resource').some((e) => e.name.endsWith('/photos.js')),
    ),
  ).toBe(false);
  await page.locator('[data-nav=history]').click();
  await page.locator('[data-history-year]').last().click();
  await expect(page.locator('[data-history-year]').last()).toHaveAttribute('aria-current', 'true');
  const point = page.locator('[data-history-point]').last();
  await point.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(point).toBeFocused();
});

test('search, clear, flip, graduate and original links', async ({ page }) => {
  await page.goto('/#graduates');
  const search = page.getByRole('searchbox');
  await search.fill('нет-такой-записи');
  await page.locator('.timeline-empty button').click();
  await expect(search).toBeFocused();
  await page.locator('[data-category=teachers]').click();
  const card = page.locator('[data-flip]').first();
  await card.click();
  await expect(card).toHaveAttribute('aria-expanded', 'true');
  await expect(card).toHaveAccessibleName(/^Вернуть карточку/);
  await page.locator('[data-category=alumni]').click();
  await page.locator('[data-timeline^="graduate-"]').first().click();
  await expect(page.locator('dialog a').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('[data-reset-timeline]').first().click();
  await search.fill('1963');
  await page.locator('#timeline-results [data-timeline=class-1963]').click();
  await expect(page.locator('dialog a').first()).toHaveAttribute('href', /^source\.html\?photo=.+/);
});

test('directors disclose AI, release video on close and switch portraits', async ({ page }) => {
  await page.goto('/#directors');
  const button = page.locator('[data-director-video]');
  await button.click();
  await expect(page.locator('dialog video')).toHaveAttribute('preload', 'none');
  await expect(page.locator('#dg-video-disclosure')).toContainText('ИИ-реконструкция');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog video')).toHaveCount(0);
  await page.locator('[data-director-select]').last().click();
  await expect(page.locator('#director-title')).toBeFocused();
  await page.locator('[data-director-step="1"]').click();
  await expect(page.locator('[data-director-select]').first()).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('source can rotate, zoom, reset and report unknown photos', async ({ page }) => {
  await page.goto('/source.html?photo=history21');
  const svg = page.locator('#source svg');
  const bounds = await svg.getAttribute('viewBox');
  await page.locator('[data-action=in]').click();
  await expect(page.locator('#zoom-label')).toHaveText('150%');
  await page.locator('[data-action=rotate]').click();
  await expect(svg).not.toHaveAttribute('viewBox', bounds);
  await page.locator('[data-action=reset]').click();
  await expect(svg).toHaveAttribute('viewBox', bounds);
  await page.goto('/source.html?photo=constructor');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.locator('button:enabled')).toHaveCount(0);
});

test('mobile menu, period and exhibition work without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await page.locator('.mobile-menu').click();
  await page.locator('dialog a[href="#life"]').click();
  await expect(page.locator('#main')).toBeFocused();
  await page.locator('.timeline-period select').selectOption('undated');
  await expect(page.locator('.decade-section')).toHaveCount(1);
  await page.locator('.legend-card').click();
  await expect(page.locator('video[preload=none]')).toHaveCount(2);
  for (const url of [
    '/',
    '#life',
    '#history',
    '#directors',
    '#about',
    '/starter/',
    '/source.html?photo=history21',
  ]) {
    await page.goto(url.startsWith('#') ? '/' + url : url);
    await expect(page.locator('h1')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      url,
    ).toBeLessThanOrEqual(320);
  }
});

test('starter switches languages and filters independently of the school', async ({ page }) => {
  await page.goto('/starter/');
  await expect(page.locator('article')).toHaveCount(3);
  await page.locator('#language').selectOption('ru');
  await page.locator('#category').selectOption('person');
  await expect(page.locator('article')).toHaveCount(1);
  await expect(page.locator('article')).toContainText('Садовник');
  await page.getByRole('searchbox').fill('1984');
  await expect(page.locator('article')).toHaveCount(0);
  await page.locator('#category').selectOption('all');
  await expect(page.locator('article')).toContainText('яблони');
});

test('late imports cannot replace the most recent room', async ({ page }) => {
  let release;
  const delayed = new Promise((resolve) => {
    release = resolve;
  });
  await page.route('**/timeline.js', async (route) => {
    await delayed;
    await route.continue();
  });
  await page.goto('/');
  const requested = page.waitForRequest('**/timeline.js');
  await page.locator('[data-nav=life]').click();
  await requested;
  await page.locator('[data-nav=about]').click();
  await expect(page.locator('.about-view')).toBeVisible();
  release();
  await page.evaluate(() => import('/timeline.js').then(() => true));
  await expect(page.locator('.about-view')).toBeVisible();
});
