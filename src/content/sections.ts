import type { PictureName } from '../content-rules/pictures.ts';
import type { Guide } from '../content-rules/schema.ts';

/** Colours, set by data-look in base.css. */
export type Look = 'brand' | 'papers' | 'money' | 'urgent' | 'tech' | 'everyday';

/** The three parts of the site, in the order Mishaal chose. Every area is in one of them. */
export const sections = [
  {
    id: 'official',
    picture: 'building',
    look: 'papers',
    areas: [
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
    ],
  },
  { id: 'tech', picture: 'phone', look: 'tech', areas: ['phone', 'internet', 'ai'] },
  { id: 'everyday', picture: 'basket', look: 'everyday', areas: ['everyday'] },
] as const satisfies readonly {
  id: string;
  picture: PictureName;
  look: Look;
  areas: readonly Guide['area'][];
}[];

export type SectionId = (typeof sections)[number]['id'];

export function sectionOf(area: Guide['area']): SectionId {
  const section = sections.find(({ areas }) => (areas as readonly string[]).includes(area));
  if (!section) throw new Error(`No section has the area "${area}"`);
  return section.id;
}

/** A part with more guides than this gets a heading for each area. */
const longPart = 12;

/** The guides of one part, split by area when there are many. */
export function groupByArea<T extends { guide: Pick<Guide, 'area'> }>(
  id: SectionId,
  guides: T[],
): { area?: Guide['area']; guides: T[] }[] {
  const areas: readonly Guide['area'][] =
    sections.find((section) => section.id === id)?.areas ?? [];
  if (guides.length <= longPart) return [{ guides }];
  return areas
    .map((area) => ({ area, guides: guides.filter(({ guide }) => guide.area === area) }))
    .filter((group) => group.guides.length);
}
