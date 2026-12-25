import { describe, expect, it } from 'vitest';
import { makeSearch, normalise } from '../../src/search/search.ts';

const find = makeSearch([
  {
    id: 'aadhaar-download',
    title: 'अपना आधार डाउनलोड करें',
    words: 'aadhaar download kaise kare आधार पासवर्ड Download your Aadhaar',
  },
  {
    id: 'upi-failed',
    title: 'पेमेंट फेल, पर पैसे कट गए',
    words: 'paisa kat gaya Payment failed, but money was cut refund',
  },
  {
    id: 'fraud-report',
    title: 'ठगी में पैसे गए? अभी कदम उठाएँ',
    words: 'thagi fraud Lost money to fraud? Act now जिनके साथ फ़ोन पर ठगी हुई',
  },
  { id: 'ration-card', title: 'ਰਾਸ਼ਨ ਕਾਰਡ', words: 'ration card' },
  { id: 'bijli', title: 'بجلی کا بل', words: 'electricity bill' },
]);

describe('search', () => {
  it.each([
    ['आधार', 'aadhaar-download'],
    ['aadhar download kaise kare', 'aadhaar-download'],
    ['adhar', 'aadhaar-download'],
    ['How do I download my Aadhaar?', 'aadhaar-download'],
    ['paise kat gaye', 'upi-failed'],
    ['पैसे कट', 'upi-failed'],
    ['thagi', 'fraud-report'],
    ['froud', 'fraud-report'],
    ['फोन पर ठगी', 'fraud-report'],
    ['ਰਾਸ਼ਨ', 'ration-card'],
    ['بجلي', 'bijli'],
  ])('puts the right guide first for "%s"', (query, id) => {
    expect(find(query)?.[0]).toBe(id);
  });

  it('finds a word while it is being typed', () => {
    expect(find('dow')).toContain('aadhaar-download');
  });

  it('finds nothing for a word no guide has', () => {
    expect(find('zebra')).toEqual([]);
  });

  it('has no answer until there is a useful word', () => {
    expect(find('  ')).toBeUndefined();
    expect(find('kaise kare')).toBeUndefined();
    expect(find('?')).toBeUndefined();
  });
});

describe('normalise', () => {
  it('treats two spellings of a word as one', () => {
    expect(normalise('फ़ोन')).toBe(normalise('फोन'));
    expect(normalise('पाँच')).toBe(normalise('पांच'));
    expect(normalise('AADHAAR')).toBe(normalise('aadhar'));
  });
});
