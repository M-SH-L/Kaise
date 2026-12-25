import { describe, expect, it } from 'vitest';
import { languages } from '../../src/i18n/languages.ts';
import { ui } from '../../src/i18n/ui.ts';

describe('languages', () => {
  it('has 13, each listed once', () => {
    expect(new Set(languages.map(({ code }) => code)).size).toBe(13);
  });

  it.each(languages)('$english text is in its own script', ({ code, script, native, how }) => {
    const own = new RegExp(`\\p{Script=${script}}`, 'u');
    for (const text of [native, how, ...Object.values(ui[code])]) expect(text).toMatch(own);
    expect(how).toMatch(/[?؟]$/);
  });
});
