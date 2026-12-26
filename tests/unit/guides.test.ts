import { describe, expect, it } from 'vitest';
import { checkContacts } from '../../src/content-rules/rules.ts';
import {
  hasUncalledPhone,
  leadSentence,
  showsGuide,
  showsText,
  splitText,
  telephone,
} from '../../src/content/show.ts';

const { contacts } = checkContacts([
  {
    id: 'fraud',
    name: 'Online fraud',
    phone: '1800-120 30',
    site: 'https://cybercrime.gov.in/',
    source: 'https://example.gov.in/',
    calledOn: null,
  },
]);

describe('text with contacts', () => {
  it('turns placeholders into a number to call and a site to open', () => {
    expect(splitText('Call {phone:fraud} or open {site:fraud}.', contacts)).toEqual([
      { text: 'Call ' },
      { text: '1800-120 30', href: 'tel:180012030' },
      { text: ' or open ' },
      { text: 'cybercrime.gov.in', href: 'https://cybercrime.gov.in/' },
      { text: '.' },
    ]);
  });

  it('keeps plain text whole', () => {
    expect(splitText('Wait a little.', contacts)).toEqual([{ text: 'Wait a little.' }]);
  });

  it('stops the build when a contact is missing', () => {
    expect(() => splitText('Call {phone:nobody}.', contacts)).toThrow('nobody');
  });

  it('knows when a text gives a number that nobody has called', () => {
    expect(hasUncalledPhone('Call {phone:fraud}.', contacts)).toBe(true);
    expect(hasUncalledPhone('Open {site:fraud}.', contacts)).toBe(false);
    const called = new Map([...contacts].map(([id, c]) => [id, { ...c, calledOn: '2026-12-25' }]));
    expect(hasUncalledPhone('Call {phone:fraud}.', called)).toBe(false);
  });

  it('strips spaces and hyphens from a number to dial', () => {
    expect(telephone('1800-120 30')).toBe('tel:180012030');
  });
});

describe('guides on the live site', () => {
  it('hides drafts, and shows untested guides with their note', () => {
    expect(showsGuide('draft', 'main')).toBe(false);
    expect(showsGuide('untested', 'main')).toBe(true);
    expect(showsGuide('published', 'main')).toBe(true);
  });

  it('shows drafts on previews', () => {
    expect(showsGuide('draft', 'claude/some-branch')).toBe(true);
    expect(showsGuide('draft', undefined)).toBe(true);
  });
});

describe('translations on the live site', () => {
  it('hides a high-risk one until people have checked it', () => {
    expect(showsText('hi', 'machine', 'high', 'main')).toBe(false);
    expect(showsText('hi', 'checked', 'high', 'main')).toBe(true);
    expect(showsText('hi', 'machine', 'normal', 'main')).toBe(true);
    expect(showsText('en', undefined, 'high', 'main')).toBe(true);
    expect(showsText('hi', 'machine', 'high', 'claude/some-branch')).toBe(true);
  });
});

describe('the big sentence of a step', () => {
  it('is the action, and the rest is smaller', () => {
    expect(leadSentence('Open the file. It asks for a password.')).toEqual([
      'Open the file.',
      'It asks for a password.',
    ]);
    expect(leadSentence('फ़ाइल खोलें। वह पासवर्ड माँगेगी।')).toEqual(['फ़ाइल खोलें।', 'वह पासवर्ड माँगेगी।']);
    expect(leadSentence('Save the number.')).toEqual(['Save the number.', '']);
  });

  it('keeps a question together with its answer', () => {
    const text = 'Not back in time? Tap “Help”.';
    expect(leadSentence(text)).toEqual([text, '']);
    expect(leadSentence('نہیں لوٹے؟ بینک کو کال کریں۔')).toEqual([
      'نہیں لوٹے؟ بینک کو کال کریں۔',
      '',
    ]);
  });
});
