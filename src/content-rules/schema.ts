import { z } from 'zod';
import { pictures } from './pictures.ts';

const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use small letters, digits and hyphens');
const date = z.iso.date();
const link = z.url({ protocol: /^https?$/ });
const words = z.string().trim().min(1);

export const areas = [
  'identity-papers',
  'certificates',
  'schemes-benefits',
  'land-home-vehicle',
  'rights-complaints',
  'work-tax-pension',
  'bank-account',
  'upi-online-banking',
  'fraud-complaints',
  'loans-savings-insurance',
  'phone',
  'internet',
  'ai',
  'everyday',
] as const;

/** One helpline or official website. Guides point to it by id, so a number is fixed in one place. */
export const contactSchema = z
  .strictObject({
    id,
    name: words,
    phone: z
      .string()
      .regex(/^[0-9][0-9 -]*[0-9]$/)
      .nullable(),
    site: link.nullable(),
    source: link,
    /** The day a person called the number and heard the right office. */
    calledOn: date.nullable(),
  })
  .refine((contact) => contact.phone || contact.site, 'needs a phone or a site');

/** guide.json: everything about a guide that is the same in every language. */
export const guideSchema = z.strictObject({
  id,
  area: z.enum(areas),
  launch: z.boolean(),
  /** "high" when a mistake could cost money, papers or safety. */
  risk: z.enum(['normal', 'high']),
  urgent: z.boolean(),
  byState: z.boolean(),
  /**
   * "untested": live, with a note that nobody has tried the steps or called every number.
   * "published": a person has checked it.
   */
  status: z.enum(['draft', 'untested', 'published']),
  /** True when the task touches an OTP, PIN or password. The text must then say never to share it. */
  secrets: z.boolean(),
  /** Shown beside the guide's name. */
  picture: z.enum(pictures),
  /** One picture for each step, in order. */
  stepPictures: z.array(z.enum(pictures)).min(1),
  contacts: z.array(id).min(1, 'needs at least one contact'),
  sources: z
    .array(
      z.strictObject({
        title: words,
        url: link,
        kind: z.enum(['official', 'other']),
        readOn: date,
      }),
    )
    .min(1, 'needs at least one source'),
  checkedOn: date,
  recheckDays: z.union([z.literal(30), z.literal(90), z.literal(180)]),
  /** The day a rule in this guide is known to change. */
  changesOn: date.optional(),
});

/** en.json, hi.json and so on: the words of a guide in one language. */
export const textSchema = z.strictObject({
  title: words,
  who: words,
  needs: z.array(words),
  cost: words,
  time: words,
  steps: z.array(z.strictObject({ text: words, warning: words.optional() })).min(1),
  warnings: z.array(words),
  problems: z.array(words),
  searchWords: z.array(words),
  /** Translations only. English has none. */
  translation: z
    .strictObject({
      status: z.enum(['machine', 'checked']),
      reviewers: z.array(words),
      /** Fingerprint of the English text this translation was made from. */
      englishVersion: z.string().regex(/^[0-9a-f]{12}$/),
    })
    .optional(),
});

export type Contact = z.infer<typeof contactSchema>;
export type Guide = z.infer<typeof guideSchema>;
export type GuideText = z.infer<typeof textSchema>;
