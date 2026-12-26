import type { Contact, Guide } from '../content-rules/schema.ts';
import { sectionOf, sections, type Look } from './sections.ts';

/** A run of text, with a link when it stands for a phone number or a website. */
export interface Piece {
  text: string;
  href?: string;
}

export const telephone = (phone: string) => `tel:${phone.replace(/\D/g, '')}`;

/** The address without "https://", so readers learn what the real site is called. */
export const siteName = (site: string) => new URL(site).host.replace(/^www\./, '');

/** Replaces {phone:id} and {site:id} with the real number or address from contacts.json. */
export function splitText(text: string, contacts: Map<string, Contact>): Piece[] {
  return text
    .split(/(\{(?:phone|site):[a-z0-9-]+\})/)
    .filter(Boolean)
    .map((part) => {
      const [, kind, id = ''] = /^\{(phone|site):(.+)\}$/.exec(part) ?? [];
      if (!kind) return { text: part };
      const contact = contacts.get(id);
      if (kind === 'phone' && contact?.phone) {
        return { text: contact.phone, href: telephone(contact.phone) };
      }
      if (kind === 'site' && contact?.site) {
        return { text: siteName(contact.site), href: contact.site };
      }
      throw new Error(`No ${kind} for contact "${id}"`);
    });
}

/** True when a text gives a number that nobody at Kaise has called. The page then says so. */
export const hasUncalledPhone = (text: string, contacts: Map<string, Contact>) =>
  [...text.matchAll(/\{phone:([a-z0-9-]+)\}/g)].some(([, id = '']) => !contacts.get(id)?.calledOn);

/**
 * Drafts are built everywhere except on the live site. Untested guides are live, with a note.
 * Cloudflare Pages gives the branch name while it builds.
 */
export const showsGuide = (status: Guide['status'], branch: string | undefined) =>
  branch !== 'main' || status !== 'draft';

/**
 * A high-risk translation goes live only when people have checked it. Other machine translations
 * go live with a note that says so. Previews show everything.
 */
export function showsText(
  code: string,
  status: 'machine' | 'checked' | undefined,
  risk: Guide['risk'],
  branch: string | undefined,
) {
  return branch !== 'main' || code === 'en' || status === 'checked' || risk === 'normal';
}

/** Which colours a guide uses. Urgent guides look urgent, whatever their area. */
export function lookOf({ urgent, area }: Pick<Guide, 'urgent' | 'area'>): Look {
  if (urgent) return 'urgent';
  if (['bank-account', 'upi-online-banking', 'loans-savings-insurance'].includes(area)) {
    return 'money';
  }
  return sections.find(({ id }) => id === sectionOf(area))?.look ?? 'papers';
}

/** Splits a step into the action, shown large, and what follows. A question keeps its answer. */
export function leadSentence(text: string): [lead: string, rest: string] {
  const [first = text] = /^[^.?؟।۔]+[.।۔](?=\s)/u.exec(text) ?? [];
  return [first, text.slice(first.length).trim()];
}
