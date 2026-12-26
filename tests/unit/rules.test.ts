import { describe, expect, it } from 'vitest';
import {
  checkContacts,
  checkGuide,
  englishVersion,
  type RawGuide,
} from '../../src/content-rules/rules.ts';
import type { GuideText } from '../../src/content-rules/schema.ts';

const rawContacts = [
  {
    id: 'fraud',
    name: 'Online fraud',
    phone: '1930',
    site: 'https://cybercrime.gov.in',
    source: 'https://example.gov.in/',
    calledOn: '2026-12-25',
  },
  {
    id: 'office',
    name: 'Office with no phone',
    phone: null,
    site: 'https://example.gov.in',
    source: 'https://example.gov.in/',
    calledOn: null,
  },
];
const { contacts } = checkContacts(rawContacts);

const english: GuideText = {
  title: 'Report stolen money',
  who: 'Anyone who lost money online',
  needs: ['The date and amount'],
  cost: 'Free',
  time: '10 minutes',
  steps: [{ text: 'Call {phone:fraud} now.', warning: 'Never share your OTP.' }],
  warnings: [],
  problems: [],
  searchWords: ['paisa kat gaya'],
};
const hindi: GuideText = {
  title: 'चोरी हुए पैसे की शिकायत करें',
  who: 'जिनके पैसे ऑनलाइन चोरी हुए',
  needs: ['तारीख और रकम'],
  cost: 'मुफ़्त',
  time: '10 मिनट',
  steps: [{ text: 'अभी {phone:fraud} पर कॉल करें।', warning: 'अपना OTP कभी न बताएँ।' }],
  warnings: [],
  problems: [],
  searchWords: [],
  translation: { status: 'machine', reviewers: [], englishVersion: englishVersion(english) },
};
const guide = {
  id: 'fraud-report',
  area: 'fraud-complaints',
  launch: true,
  risk: 'high',
  urgent: true,
  byState: false,
  status: 'published',
  secrets: true,
  picture: 'alarm',
  stepPictures: ['call-now'],
  contacts: ['fraud'],
  sources: [
    { title: 'Portal', url: 'https://cybercrime.gov.in', kind: 'official', readOn: '2026-12-25' },
  ],
  checkedOn: '2026-12-25',
  recheckDays: 30,
};

function check(change: { guide?: object; en?: object; hi?: object } = {}, folder = 'fraud-report') {
  const raw: RawGuide = {
    folder,
    guide: { ...guide, ...change.guide },
    texts: { en: { ...english, ...change.en }, hi: { ...hindi, ...change.hi } },
  };
  return checkGuide(raw, contacts);
}
const errors = (...args: Parameters<typeof check>) =>
  check(...args)
    .filter(({ level }) => level === 'error')
    .map(({ where, message }) => `${where} ${message}`)
    .join('\n');

describe('guide rules', () => {
  it('accepts a complete guide', () => {
    expect(check()).toEqual([]);
  });

  it.each([
    ['a missing source', { guide: { sources: [] } }, 'needs at least one source'],
    ['no contact', { guide: { contacts: [] } }, 'needs at least one contact'],
    ['an unknown contact', { guide: { contacts: ['nobody'] } }, 'unknown contact "nobody"'],
    ['an editor note', { guide: { editor_note: 'check this' } }, 'editor_note'],
    [
      'no official source once published',
      { guide: { sources: [{ ...guide.sources[0], kind: 'other' }] } },
      'without an official source',
    ],
  ])('refuses %s', (_name, change, message) => {
    expect(errors(change)).toContain(message);
  });

  it('refuses a published guide whose helpline nobody has called', () => {
    const uncalled = checkContacts([{ ...rawContacts[0], calledOn: null }]).contacts;
    const raw = { folder: 'fraud-report', guide, texts: { en: english, hi: hindi } };
    expect(checkGuide(raw, uncalled)[0]?.message).toContain('nobody has called "fraud"');
    expect(checkGuide({ ...raw, guide: { ...guide, status: 'draft' } }, uncalled)).toEqual([]);
  });

  it('lets an untested guide have uncalled helplines, but not go without an official source', () => {
    const uncalled = checkContacts([{ ...rawContacts[0], calledOn: null }]).contacts;
    const raw = { folder: 'fraud-report', guide, texts: { en: english, hi: hindi } };
    const untested = { ...guide, status: 'untested' };
    expect(checkGuide({ ...raw, guide: untested }, uncalled)).toEqual([]);
    const sources = [{ ...guide.sources[0], kind: 'other' }];
    expect(errors({ guide: { status: 'untested', sources } })).toContain(
      'without an official source',
    );
  });

  it('refuses a folder with another name, or without English', () => {
    expect(errors({}, 'other')).toContain('does not match the folder');
    const raw = { folder: 'fraud-report', guide, texts: { hi: hindi } };
    expect(checkGuide(raw, contacts)[0]?.message).toContain('English comes first');
  });
});

describe('text rules', () => {
  it.each([
    ['a short helpline', 'Call 1930 now.', 'phone number'],
    ['a long number', 'Call 1800-103-0025 now.', 'phone number'],
    ['a web address', 'Open cybercrime.gov.in now.', 'web address'],
    ['an unknown placeholder', 'Call {phone:nobody}.', 'unknown contact'],
    ['a phone the contact lacks', 'Call {phone:office}.', 'has no phone'],
    ['a broken placeholder', 'Call {phone fraud}.', 'broken placeholder'],
  ])('refuses %s typed in a step', (_name, text, message) => {
    expect(errors({ en: { steps: [{ text, warning: 'Never share your OTP.' }] } })).toContain(
      message,
    );
  });

  it('allows dates, amounts and lengths of time', () => {
    const needs = ['Born after 1 October 2023, 10-14 days, 2,00,000 rupees'];
    expect(errors({ en: { needs } })).not.toContain('phone number');
  });

  it('refuses digits from other scripts', () => {
    expect(errors({ hi: { time: '१० मिनट' } })).toContain('digits 0 to 9');
  });

  it('warns above 15 words and refuses above 20', () => {
    const sentence = (count: number) => `${Array(count).fill('word').join(' ')}.`;
    expect(errors({ en: { who: sentence(16) } })).not.toContain('words');
    expect(check({ en: { who: sentence(16) } }).some((p) => p.message.includes('16 words'))).toBe(
      true,
    );
    expect(errors({ en: { who: sentence(21) } })).toContain('21 words');
  });

  it('requires the OTP, PIN or password warning', () => {
    expect(
      errors({ en: { steps: [{ text: 'Type the OTP.', warning: 'Be careful.' }] } }),
    ).toContain('never to share');
  });
});

describe('translation rules', () => {
  it.each([
    ['a lost step', { steps: [...hindi.steps, ...hindi.steps] }, 'has 2 steps'],
    ['a lost warning', { steps: [{ text: hindi.steps[0]?.text }] }, 'step 1 warning: missing'],
    [
      'a lost contact',
      { steps: [{ ...hindi.steps[0], text: 'अभी कॉल करें।' }] },
      'placeholders differ',
    ],
    ['the wrong script', { title: 'Report stolen money' }, 'not in Devanagari'],
    [
      'one reviewer on a high-risk guide',
      { translation: { ...hindi.translation, status: 'checked', reviewers: ['A', 'A'] } },
      'needs 2 different',
    ],
  ])('refuses %s', (_name, hi, message) => {
    expect(errors({ hi })).toContain(message);
  });

  it('marks a translation out of date when the English changes', () => {
    const found = check({ en: { cost: 'Free of cost' } });
    expect(found).toEqual([
      expect.objectContaining({ level: 'warning', where: expect.stringContaining('hi.json') }),
    ]);
  });
});

it('refuses a guide without one picture for each step', () => {
  expect(errors({ guide: { stepPictures: ['call-now', 'keep'] } })).toContain(
    'has 2 step pictures for 1 steps',
  );
});

describe('contacts', () => {
  it('refuses a repeated id and a contact with nothing to use', () => {
    const [first] = rawContacts;
    const { problems } = checkContacts([
      first,
      first,
      { ...first, id: 'x', phone: null, site: null },
    ]);
    expect(problems.map((p) => p.message)).toEqual([
      '"fraud" is listed twice',
      'needs a phone or a site',
    ]);
  });
});
