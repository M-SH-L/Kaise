import { expect, it } from 'vitest';
import { pageFault } from '../../scripts/live-page.ts';

it('passes a good page and names a bad one', () => {
  const html = '<html lang="hi" dir="ltr"><link hreflang="x-default">';
  expect(pageFault('/hi/', 200, html)).toBeUndefined();
  expect(pageFault('/hi/', 500, html)).toContain('500');
  expect(pageFault('/ta/', 200, html)).toContain('"ta"');
  expect(pageFault('/hi/', 200, '<html lang="hi">')).toContain('other languages');
});
