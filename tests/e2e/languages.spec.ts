import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { languages } from '../../src/i18n/languages.ts';

const site = 'https://kaise.mishaalshetty.com';

for (const { code, dir, how, english } of languages) {
  test(`${english} page`, async ({ page }) => {
    let bytes = 0;
    let lettering = 0;
    page.on('response', async (response) => {
      const size = (await response.body()).length;
      if (response.url().includes('/fonts/')) lettering += size;
      else bytes += size;
    });
    await page.goto(`/${code}/`, { waitUntil: 'networkidle' });

    await expect(page.locator('html')).toHaveAttribute('lang', code);
    await expect(page.locator('html')).toHaveAttribute('dir', dir);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(how);

    // "loaded" means the page draws letters with it, so this fails if a script falls back
    // to the phone's own font.
    const used = await page.evaluate(() =>
      [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family),
    );
    const own = used.filter((family) => !/Kaise (Brand|Latin)/.test(family));
    expect(own, 'main font of this script').toHaveLength(code === 'en' ? 0 : 1);

    const alternates = await page
      .locator('link[rel="alternate"]')
      .evaluateAll((links) =>
        links.map((link) => [link.getAttribute('hreflang'), link.getAttribute('href')]),
      );
    expect(alternates).toEqual([
      ...languages.map((other) => [other.code, `${site}/${other.code}/`]),
      ['x-default', `${site}/`],
    ]);
    for (const other of languages) {
      await expect(page.locator(`nav a[href="/${other.code}/"]`)).toHaveCount(
        other.code === code ? 0 : 1,
      );
    }

    expect(bytes, 'page weight').toBeLessThan(40 * 1024);
    // Kept by the phone for a year. Slow connections show the phone's own letters meanwhile.
    expect(lettering, 'lettering of one script, Latin and the logo').toBeLessThan(150 * 1024);
    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(sideways, 'sideways scroll at 320 px').toBeLessThanOrEqual(0);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test('the first page leads to every language', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation').getByRole('link')).toHaveCount(languages.length);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole('link', { name: 'தமிழ்' }).click();
  await expect(page).toHaveURL(/\/ta\/$/);
});

test('the security policy and the launch block are sent', async ({ page }) => {
  const blocked: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') blocked.push(message.text());
  });
  const response = await page.goto('/hi/', { waitUntil: 'networkidle' });
  const headers = response?.headers() ?? {};
  expect(headers['content-security-policy']).toContain("default-src 'none'");
  expect(headers['x-robots-tag']).toBe('noindex');
  expect(blocked).toEqual([]);
});
