import rawContacts from '../../content/contacts.json';
import { checkContacts } from '../content-rules/rules.ts';
import { guideSchema, textSchema, type Guide, type GuideText } from '../content-rules/schema.ts';
import { languages, type LanguageCode } from '../i18n/languages.ts';
import { showsGuide, showsText } from './show.ts';

export interface LoadedGuide {
  guide: Guide;
  texts: Map<LanguageCode, GuideText>;
}

export const { contacts } = checkContacts(rawContacts);

// The rules have already checked these files: scripts/check-content.ts runs before every build.
const files = import.meta.glob<unknown>('../../content/guides/*/*.json', {
  eager: true,
  import: 'default',
});

const branch = process.env['CF_PAGES_BRANCH'];

const all = Object.entries(files)
  .filter(([path]) => path.endsWith('/guide.json'))
  .map(([path, raw]): LoadedGuide => {
    const guide = guideSchema.parse(raw);
    const texts = new Map<LanguageCode, GuideText>();
    for (const { code } of languages) {
      const file = files[path.replace('guide.json', `${code}.json`)];
      if (!file) continue;
      const text = textSchema.parse(file);
      if (showsText(code, text.translation?.status, guide.risk, branch)) texts.set(code, text);
    }
    return { guide, texts };
  });

/** Urgent guides come first, and tested ones before untested ones. */
const rank = ({ guide }: LoadedGuide) =>
  Number(guide.urgent) * 2 + Number(guide.status === 'published');

/** The guides this build shows. */
export const guides = all
  .filter(({ guide }) => showsGuide(guide.status, branch))
  .sort((a, b) => rank(b) - rank(a));

/** Languages with at least one guide. Only these have a library. */
export const libraryCodes = languages
  .map(({ code }) => code)
  .filter((code) => guides.some(({ texts }) => texts.has(code)));

export const guidesIn = (code: LanguageCode) =>
  guides.flatMap(({ guide, texts }) => {
    const text = texts.get(code);
    return text ? [{ guide, text }] : [];
  });
