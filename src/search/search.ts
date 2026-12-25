import MiniSearch from 'minisearch';

export interface SearchEntry {
  id: string;
  title: string;
  /** Everything else that should find the guide: other names, English words, who it is for. */
  words: string;
}

/**
 * Makes two spellings of one word the same: फ़ोन and फोन, पाँच and पांच, aadhaar and adhar,
 * Arabic and Urdu forms of ye and kaf. Joiners and Urdu vowel marks are dropped.
 */
export const normalise = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u093c\u09bc\u0a3c\u0abc\u0b3c\u064b-\u0652\u200c\u200d]/g, '')
    .replace(/\u0901/g, '\u0902')
    .replace(/[\u064a\u0649]/g, '\u06cc')
    .replace(/\u0643/g, '\u06a9')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/([a-z])\1+/g, '$1');

/** Words people type around the thing they want. They say nothing about which guide it is. */
const fillers = new Set(
  normalise(
    `how to do does i my me the a an is was it of for in on and
     kaise kese kare karen karna karein ka ki ke ko se hai mera meri apna
     कैसे करें करे करना का की के को से में है पर मेरा मेरी अपना
     কীভাবে করব করবেন আমার எப்படி எனது کیسے کریں کا کی کے کو سے میں ہے میرا`,
  ).split(/\s+/),
);

const split = (text: string) =>
  normalise(text)
    .split(/[\s\p{P}\p{S}]+/u)
    .filter((word) => word && !fillers.has(word));

/** Returns guide ids, best first, or undefined when the query has no useful word yet. */
export function makeSearch(entries: SearchEntry[]) {
  const index = new MiniSearch<SearchEntry>({
    fields: ['title', 'words'],
    tokenize: split,
    processTerm: (term) => term,
    searchOptions: {
      boost: { title: 2 },
      prefix: (term) => term.length > 1,
      fuzzy: (term) => (term.length > 3 ? 0.25 : false),
    },
  });
  index.addAll(entries);
  return (query: string): string[] | undefined =>
    split(query).length ? index.search(query).map(({ id }) => String(id)) : undefined;
}
