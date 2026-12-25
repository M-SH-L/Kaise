import { expect, it } from 'vitest';
import { areas } from '../../src/content-rules/schema.ts';
import { sectionOf, sections } from '../../src/content/sections.ts';

it('puts every area in one section, official first', () => {
  expect(sections.map(({ id }) => id)).toEqual(['official', 'tech', 'everyday']);
  expect(sections.flatMap((section) => section.areas).sort()).toEqual([...areas].sort());
  expect(sectionOf('fraud-complaints')).toBe('official');
  expect(sectionOf('ai')).toBe('tech');
  expect(sectionOf('everyday')).toBe('everyday');
});
