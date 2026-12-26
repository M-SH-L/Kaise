import { readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const code of ['en', 'hi', 'bn', 'ta', 'ur']) {
  test(`library in ${code}`, async ({ page }) => {
    let script = 0;
    page.on('response', async (response) => {
      if (response.url().endsWith('.js')) script += (await response.body()).length;
    });
    await page.goto(`/${code}/library/`, { waitUntil: 'networkidle' });
    const parts = page.locator('#sections > section');
    await expect(parts).toHaveCount(3);
    expect(await parts.evaluateAll((all) => all.map(({ id }) => id))).toEqual([
      'official',
      'tech',
      'everyday',
    ]);
    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(sideways, 'sideways scroll at 320 px').toBeLessThanOrEqual(0);
    expect(script, 'script on the page').toBeLessThan(30 * 1024);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test('a reader finds a guide by typing', async ({ page }) => {
  const sent: string[] = [];
  await page.goto('/hi/', { waitUntil: 'networkidle' });
  await page.locator('#guides').getByRole('link', { name: 'गाइड खोजें' }).click();
  const box = page.getByRole('searchbox');
  await expect(box).toBeVisible();
  await page.waitForLoadState('networkidle');
  page.on('request', (request) => sent.push(request.url()));

  await box.fill('paise kat gaye');
  await expect(page.locator('#results a').first()).toHaveAttribute(
    'href',
    '/hi/guides/upi-failed/',
  );
  await expect(page.locator('#sections')).toBeHidden();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await box.fill('zebra');
  await expect(page.getByRole('status')).toHaveText('कोई गाइड नहीं मिली। दूसरा शब्द लिखें।');
  await expect(page.locator('#sections')).toBeVisible();
  expect(sent, 'nothing typed leaves the phone').toEqual([]);

  await box.fill('aadhar');
  await box.press('Enter');
  await page.locator('#results a').first().click();
  await expect(page).toHaveURL(/\/hi\/guides\/aadhaar-download\/$/);
});

test('every guide is listed without scripts', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://localhost:4321',
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto('/en/library/');
  await expect(page.locator('#sections a')).toHaveCount(readdirSync('content/guides').length);
  await expect(page.getByRole('searchbox')).toBeHidden();
  await context.close();
});

test('the home page leads to a part of the library, and has no dead ends', async ({ page }) => {
  for (const code of ['en', 'hi']) {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto(`/${code}/`);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const spare = await page.evaluate(() => {
      const bar = document.querySelector('.bar')?.clientHeight ?? 0;
      return (
        innerHeight - bar - (document.querySelector<HTMLElement>('#guides')?.offsetHeight ?? 0)
      );
    });
    expect(spare, `${code} home fits`).toBeGreaterThanOrEqual(-2);
  }
  await page.goto('/hi/');
  await expect(page.locator('#guides li a')).toHaveCount(4);
  // Parts with no guides yet say so and are not links. Bengali has official guides only.
  await page.goto('/bn/');
  await expect(page.locator('#guides li')).toHaveCount(4);
  await expect(page.locator('#guides li:not(:has(a))')).toHaveCount(2);
  await page.goto('/en/');
  await page.getByRole('link', { name: 'Government and bank' }).click();
  await expect(page).toHaveURL(/\/en\/library\/#official$/);
  await expect(page.locator('#official').getByRole('heading', { level: 2 })).toBeInViewport();
});
