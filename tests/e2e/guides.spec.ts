import { readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const codes = ['en', 'hi', 'bn', 'ta', 'ur'];
const guides = ['aadhaar-download', 'upi-failed', 'fraud-report'];

for (const code of codes) {
  for (const id of guides) {
    test(`${id} in ${code}`, async ({ page }) => {
      await page.goto(`/${code}/guides/${id}/`);
      await expect(page.locator('html')).toHaveAttribute('lang', code);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      expect(await page.locator('link[hreflang]').count()).toBe(codes.length + 1);
      const sideways = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(sideways, 'sideways scroll at 320 px').toBeLessThanOrEqual(0);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }
}

test('Next leads through every screen, and Back returns', async ({ page }) => {
  await page.goto('/en/guides/aadhaar-download/');
  await page.getByRole('link', { name: 'Start' }).click();
  const screens = ['ready', 'step-1', 'step-2', 'step-3', 'step-4', 'step-5', 'safe', 'problem'];
  for (const id of screens) {
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await page.locator(`#${id}`).getByRole('link', { name: 'Next' }).click();
  }
  await expect(page.locator('#help').getByRole('heading')).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/#problem$/);
});

test('a tap on Next moves the page on a phone', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://localhost:4321',
    viewport: { width: 390, height: 664 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await page.goto('/en/guides/upi-failed/#step-1');
  // iPhone browsers ignore links inside a page that snaps: https://bugs.webkit.org/show_bug.cgi?id=272079
  const snap = await page.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType);
  expect(snap).toBe('none');
  await page.locator('#step-1').getByRole('link', { name: 'Next' }).tap();
  await expect(page.locator('#step-2').getByRole('heading')).toBeInViewport({ ratio: 1 });
  await context.close();
});

test('an urgent guide offers the call before anything else', async ({ page }) => {
  await page.goto('/hi/guides/fraud-report/');
  const first = page.locator('main a').first();
  await expect(first).toHaveAttribute('href', 'tel:1930');
  await expect(first).toBeInViewport();
});

for (const [width, height] of [
  [360, 640],
  [390, 760],
  [820, 1180],
  [1366, 768],
] as const) {
  test(`each screen fits and is centred at ${width} x ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const code of ['en', 'hi']) {
      await page.goto(`/${code}/guides/fraud-report/`);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const faults = await page.evaluate(() => {
        const room = innerHeight - (document.querySelector('.bar')?.clientHeight ?? 0);
        return [...document.querySelectorAll<HTMLElement>('.screen:not(#languages)')].flatMap(
          (screen) => {
            const middle = screen.querySelector('.middle')?.getBoundingClientRect();
            const offCentre = middle && Math.abs(middle.x + middle.width / 2 - innerWidth / 2) > 8;
            return screen.offsetHeight > room + 2 || offCentre ? [screen.id || 'first'] : [];
          },
        );
      });
      expect(faults, code).toEqual([]);
    }
  });
}

for (const code of ['en', 'hi']) {
  test(`every guide fits a small phone, in ${code}`, async ({ page }) => {
    test.setTimeout(120_000);
    const faults: string[] = [];
    for (const id of readdirSync('content/guides')) {
      await page.setViewportSize({ width: 360, height: 640 });
      await page.goto(`/${code}/guides/${id}/`);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const tall = await page.evaluate(() => {
        const room = innerHeight - (document.querySelector('.bar')?.clientHeight ?? 0);
        return [...document.querySelectorAll<HTMLElement>('.screen:not(#languages)')]
          .filter((screen) => screen.offsetHeight > room + 2)
          .map((screen) => screen.id || 'first');
      });
      await page.setViewportSize({ width: 320, height: 568 });
      const sideways = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      if (tall.length || sideways) faults.push(`${id} ${tall.join(' ')} ${sideways}`);
    }
    expect(faults).toEqual([]);
  });
}

test('an untested guide says so, and so does a number nobody has called', async ({ page }) => {
  await page.goto('/en/guides/pan-apply/');
  await expect(page.getByText('Not tested yet.')).toBeInViewport();
  await expect(page.locator('#help')).toContainText('We have not called this number yet');
  await page.goto('/en/guides/daily-gas-cylinder/');
  await expect(page.locator('#step-2')).toContainText('We have not called this number yet');
  await page.goto('/en/guides/upi-failed/');
  await expect(page.getByText('Not tested yet.')).toHaveCount(0);
  await expect(page.locator('#help')).not.toContainText('We have not called this number yet');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
