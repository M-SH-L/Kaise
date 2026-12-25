/** What is wrong with a live page, or nothing if it is fine. */
export function pageFault(path: string, status: number, html: string): string | undefined {
  if (status !== 200) return `${path} answered ${status}`;
  const lang = path.split('/')[1] || 'en';
  if (!html.includes(`<html lang="${lang}"`)) return `${path} is not marked as "${lang}"`;
  if (!html.includes('hreflang="x-default"')) return `${path} has no links to other languages`;
  return undefined;
}
