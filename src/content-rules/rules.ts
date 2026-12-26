import { createHash } from 'node:crypto';
import type { z } from 'zod';
import { languages } from '../i18n/languages.ts';
import {
  contactSchema,
  guideSchema,
  textSchema,
  type Contact,
  type Guide,
  type GuideText,
} from './schema.ts';

export interface Problem {
  level: 'error' | 'warning';
  where: string;
  message: string;
}

/** A guide folder as read from disk, before any checks. */
export interface RawGuide {
  folder: string;
  guide: unknown;
  /** Language code to file contents. */
  texts: Record<string, unknown>;
}

const placeholder = /\{(phone|site):([a-z0-9-]+)\}/g;
const latinLetters = /\p{Script=Latin}/u;

/** Changes whenever the English words change, so older translations can be marked out of date. */
export function englishVersion(text: GuideText): string {
  return createHash('sha256').update(JSON.stringify(text)).digest('hex').slice(0, 12);
}

export function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

/** Every piece of text a reader will see, with its place in the file. */
function strings(text: GuideText): [string, string][] {
  return [
    ['title', text.title],
    ['who', text.who],
    ['cost', text.cost],
    ['time', text.time],
    ...text.needs.map((value, i): [string, string] => [`needs ${i + 1}`, value]),
    ...text.steps.flatMap((step, i): [string, string][] => [
      [`step ${i + 1}`, step.text],
      ...(step.warning ? [[`step ${i + 1} warning`, step.warning] as [string, string]] : []),
    ]),
    ...text.warnings.map((value, i): [string, string] => [`warning ${i + 1}`, value]),
    ...text.problems.map((value, i): [string, string] => [`problem ${i + 1}`, value]),
  ];
}

const placeholdersIn = (value: string) => [...value.matchAll(placeholder)].map(([all]) => all);

function parse<T>(schema: z.ZodType<T>, value: unknown, where: string, problems: Problem[]) {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  for (const issue of result.error.issues) {
    const field = issue.path.length ? `${issue.path.join('.')}: ` : '';
    problems.push({ level: 'error', where, message: `${field}${issue.message}` });
  }
  return undefined;
}

export function checkContacts(raw: unknown): {
  contacts: Map<string, Contact>;
  problems: Problem[];
} {
  const problems: Problem[] = [];
  const contacts = new Map<string, Contact>();
  const where = 'contacts.json';
  if (!Array.isArray(raw)) {
    return { contacts, problems: [{ level: 'error', where, message: 'must be a list' }] };
  }
  raw.forEach((entry, i) => {
    const contact = parse(contactSchema, entry, `${where} entry ${i + 1}`, problems);
    if (!contact) return;
    if (contacts.has(contact.id)) {
      problems.push({ level: 'error', where, message: `"${contact.id}" is listed twice` });
    }
    contacts.set(contact.id, contact);
  });
  return { contacts, problems };
}

function checkText(
  text: GuideText,
  where: string,
  contacts: Map<string, Contact>,
  problems: Problem[],
) {
  const error = (message: string) => problems.push({ level: 'error', where, message });
  const known = [...contacts.values()].flatMap((contact) =>
    contact.phone ? [contact.phone.replace(/\D/g, '')] : [],
  );

  for (const [place, value] of strings(text)) {
    for (const [, kind, id = ''] of value.matchAll(placeholder)) {
      const contact = contacts.get(id);
      if (!contact) error(`${place}: unknown contact "${id}"`);
      else if (!contact[kind as 'phone' | 'site'])
        error(`${place}: contact "${id}" has no ${kind}`);
    }

    const plain = value.replace(placeholder, '');
    if (/[{}]/.test(plain)) error(`${place}: broken placeholder`);
    if (/https?:|www\.|\b[a-z0-9-]+\.(gov|com|org|net|in)\b/i.test(plain)) {
      error(`${place}: web address typed inside the text. Use {site:contact-id}`);
    }
    if (/[^\P{Nd}0-9]/u.test(plain)) error(`${place}: use the digits 0 to 9`);
    for (const [run] of plain.matchAll(/\d[\d -]*\d/g)) {
      const digits = run.replace(/\D/g, '');
      if (digits.length >= 7 || known.includes(digits)) {
        error(`${place}: phone number typed inside the text. Use {phone:contact-id}`);
      }
    }
  }
}

function checkEnglish(text: GuideText, guide: Guide, where: string, problems: Problem[]) {
  if (text.translation) {
    problems.push({ level: 'error', where, message: 'English must not have a translation block' });
  }
  for (const [place, value] of strings(text)) {
    for (const sentence of sentences(value)) {
      const count = sentence.split(/\s+/).length;
      if (count > 15) {
        problems.push({
          level: count > 20 ? 'error' : 'warning',
          where,
          message: `${place}: sentence has ${count} words. Aim for 15, never above 20`,
        });
      }
    }
  }
  const warnsAboutSecrets = strings(text)
    .flatMap(([, value]) => sentences(value))
    .some((s) => /\b(never|do not|don't|don’t)\b/i.test(s) && /\b(OTP|PIN|password)\b/i.test(s));
  if (guide.secrets && !warnsAboutSecrets) {
    problems.push({
      level: 'error',
      where,
      message: 'must tell the reader never to share an OTP, PIN or password',
    });
  }
}

function checkTranslation(
  text: GuideText,
  english: GuideText,
  guide: Guide,
  code: string,
  where: string,
  problems: Problem[],
) {
  const error = (message: string) => problems.push({ level: 'error', where, message });

  if (!text.translation) error('needs a translation block');
  else {
    const { status, reviewers, englishVersion: version } = text.translation;
    const needed = guide.risk === 'high' ? 2 : 1;
    if (status === 'checked' && new Set(reviewers).size < needed) {
      error(`marked checked, but needs ${needed} different reviewer(s)`);
    }
    if (version !== englishVersion(english)) {
      problems.push({ level: 'warning', where, message: 'out of date: the English has changed' });
    }
  }

  for (const list of ['needs', 'steps', 'warnings', 'problems'] as const) {
    if (text[list].length !== english[list].length) {
      error(`has ${text[list].length} ${list}, but English has ${english[list].length}`);
    }
  }

  const translated = new Map(strings(text));
  for (const [place, value] of strings(english)) {
    const other = translated.get(place);
    if (other === undefined) {
      if (place.endsWith(' warning')) error(`${place}: missing`);
      continue;
    }
    if (placeholdersIn(other).sort().join() !== placeholdersIn(value).sort().join()) {
      error(`${place}: contact placeholders differ from English`);
    }
  }

  // Sentences may hold English words such as OTP, but each must also use the language's own script.
  const script = languages.find((language) => language.code === code)?.script;
  const own = new RegExp(`\\p{Script=${script}}`, 'u');
  for (const [place, value] of translated) {
    const plain = value.replace(placeholder, '');
    if (latinLetters.test(plain) && !own.test(plain)) error(`${place}: not in ${script} script`);
  }
}

export function checkGuide(raw: RawGuide, contacts: Map<string, Contact>): Problem[] {
  const problems: Problem[] = [];
  const at = (file: string) => `guides/${raw.folder}/${file}`;
  const inGuide = (message: string) =>
    problems.push({ level: 'error', where: at('guide.json'), message });

  const guide = parse(guideSchema, raw.guide, at('guide.json'), problems);
  const texts = new Map<string, GuideText>();
  for (const [code, value] of Object.entries(raw.texts)) {
    if (!languages.some((language) => language.code === code)) {
      problems.push({ level: 'error', where: at(`${code}.json`), message: 'unknown language' });
      continue;
    }
    const text = parse(textSchema, value, at(`${code}.json`), problems);
    if (text) texts.set(code, text);
  }
  if (!('en' in raw.texts)) {
    problems.push({
      level: 'error',
      where: at('en.json'),
      message: 'missing. English comes first',
    });
  }
  if (!guide) return problems;

  if (guide.id !== raw.folder) inGuide(`id "${guide.id}" does not match the folder name`);
  for (const id of guide.contacts) {
    if (!contacts.has(id)) inGuide(`unknown contact "${id}"`);
  }
  if (guide.status !== 'draft' && !guide.sources.some(({ kind }) => kind === 'official')) {
    inGuide(`${guide.status} without an official source`);
  }
  if (guide.status === 'published') {
    for (const id of guide.contacts) {
      const contact = contacts.get(id);
      if (contact?.phone && !contact.calledOn) {
        inGuide(`published, but nobody has called "${id}" yet`);
      }
    }
  }

  const english = texts.get('en');
  if (english && guide.stepPictures.length !== english.steps.length) {
    inGuide(`has ${guide.stepPictures.length} step pictures for ${english.steps.length} steps`);
  }
  for (const [code, text] of texts) {
    const where = at(`${code}.json`);
    checkText(text, where, contacts, problems);
    if (code === 'en') checkEnglish(text, guide, where, problems);
    else if (english) checkTranslation(text, english, guide, code, where, problems);
  }
  return problems;
}
