/**
 * Opens five live pages and fails if one is wrong.
 *   pnpm check:live                    check what is live now
 *   pnpm check:live <address> <commit> wait up to 10 minutes for that commit first
 */
import { pageFault } from './live-page.ts';

const [site = 'https://kaise.mishaalshetty.com', commit] = process.argv.slice(2);
const pages = ['/', '/en/', '/hi/', '/ta/', '/ur/'];
const wait = (seconds: number) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

if (commit) {
  const deadline = Date.now() + 10 * 60 * 1000;
  for (;;) {
    const live = await fetch(`${site}/version.txt`)
      .then((response) => response.text())
      .catch(() => '');
    if (live.trim() === commit) break;
    if (Date.now() > deadline) throw new Error(`${commit} did not go live within 10 minutes`);
    await wait(15);
  }
}

const faults = await Promise.all(
  pages.map(async (path) => {
    const response = await fetch(`${site}${path}`, { redirect: 'manual' });
    return pageFault(path, response.status, await response.text());
  }),
);
const found = faults.filter((fault) => fault !== undefined);
if (found.length) throw new Error(`The live site is broken: ${found.join('; ')}`);
console.log(`${pages.length} pages are fine at ${site}`);
