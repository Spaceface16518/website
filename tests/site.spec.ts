import { expect, test } from '@playwright/test';
import { readdir } from 'node:fs/promises';
import { projects } from '../src/data/profile.ts';

test('the deployable pages contain their content and ship zero JavaScript', async ({ request }) => {
  const files = await readdir('dist', { recursive: true });
  expect(files.filter((file) => /\.(?:[cm]?js|wasm)$/i.test(file))).toEqual([]);

  for (const [path, status] of [
    ['/', 200],
    ['/retired/blog-post', 404],
  ] as const) {
    const response = await request.get(path);
    expect(response.status()).toBe(status);
    expect(response.headers()['cache-control']).toBe('public, max-age=0, must-revalidate');
    expect(response.headers()['x-content-type-options']).toBe('nosniff');
    expect(response.headers()['referrer-policy']).toBe('strict-origin-when-cross-origin');
    const html = await response.text();
    expect(html).not.toMatch(/<script\b|\son\w+=|data-hk=/i);
    if (status === 200) {
      expect(html.match(/<article\b/g)).toHaveLength(projects.length);
    } else {
      expect(html).toContain('This page has moved on.');
    }
  }
});

test('only the content-addressed favicon gets a year of browser caching', async ({ page, request }) => {
  await page.goto('/');
  const iconPath = await page.locator('link[rel="icon"]').getAttribute('href');
  expect(iconPath).toMatch(/^\/favicon-[0-9a-f]{16}\.svg$/);
  const icon = await request.get(iconPath!);
  expect(icon.status()).toBe(200);
  expect(icon.headers()['cache-control']).toBe('public, max-age=31536000, immutable');

  const stableIcon = await request.get('/favicon.svg');
  expect(stableIcon.status()).toBe(200);
  expect(await stableIcon.body()).toEqual(await icon.body());
  expect(stableIcon.headers()['cache-control']).toBe('public, max-age=0, must-revalidate');

  const homepage = await request.get('/');
  const etag = homepage.headers().etag;
  expect(etag).toBeTruthy();
  const revalidated = await request.get('/', { headers: { 'If-None-Match': etag } });
  expect(revalidated.status()).toBe(304);
});

test('legacy about links redirect permanently to the about section', async ({ request }) => {
  for (const path of ['/about', '/about/']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe('/#about');
  }
});

for (const width of [375, 1280]) {
  test(`native project filters and disclosures work at ${width}px without JavaScript`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const cards = page.locator('article:visible');
    const count = page.locator('.result-count:visible');
    await expect(cards).toHaveCount(projects.length);
    await expect(page.getByRole('radio', { name: 'All', exact: true })).toBeChecked();

    for (const category of ['Hardware', 'AI', 'Research', 'All']) {
      await page.getByRole('group').getByText(category, { exact: true }).click();
      const selected =
        category === 'All' ? projects : projects.filter((p) => p.category === category);
      await expect(cards.getByRole('heading')).toHaveText(selected.map((p) => p.name));
      await expect(count).toHaveText(
        `${selected.length} ${selected.length === 1 ? 'project' : 'projects'}`,
      );
    }

    await page.getByRole('radio', { name: 'All', exact: true }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'Hardware' })).toBeChecked();
    await page.keyboard.press('Tab');
    await expect(cards.first().locator('summary')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(cards.first().locator('details p')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  });
}
