import { expect, it } from 'vitest';
import { areas } from '../../src/content-rules/schema.ts';
import { groupByArea, sectionOf, sections } from '../../src/content/sections.ts';

it('puts every area in one section, official first', () => {
  expect(sections.map(({ id }) => id)).toEqual(['official', 'tech', 'everyday']);
  expect(sections.flatMap((section) => section.areas).sort()).toEqual([...areas].sort());
  expect(sectionOf('fraud-complaints')).toBe('official');
  expect(sectionOf('ai')).toBe('tech');
  expect(sectionOf('everyday')).toBe('everyday');
});

it('splits a long part by area, in order, and leaves a short one whole', () => {
  const guide = (area: (typeof areas)[number]) => ({ guide: { area } });
  const short = [guide('bank-account'), guide('certificates')];
  expect(groupByArea('official', short)).toEqual([{ guides: short }]);

  const banks = Array.from({ length: 12 }, () => guide('bank-account'));
  const paper = guide('certificates');
  expect(groupByArea('official', [...banks, paper])).toEqual([
    { area: 'certificates', guides: [paper] },
    { area: 'bank-account', guides: banks },
  ]);
});
