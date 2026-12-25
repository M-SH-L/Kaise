# Kaise

A free public website that explains everyday processes in simple words, in 13 languages. The plan is the single source of truth: https://claude.ai/artifact/TWxqUDNtgS6ngPcBBWg7Un. Where a skill or a habit disagrees with the plan, the plan wins.

## Commands

- `pnpm install`, then `pnpm dev`
- `pnpm verify` runs everything a pull request must pass. While working, run only the check for what you changed: `pnpm check:content`, `pnpm check:types`, `pnpm lint`, `pnpm test`, or `pnpm build && pnpm test:e2e`.

## How to work

1. One work package from the plan is one branch and one pull request. Read its row first.
2. Write a short task list in `docs/plans/` for anything larger than a small fix.
3. For search, the API, the import script and the content rules, write the failing test first.
4. Look at every screen at 320 px and 390 px, in English, Hindi and Urdu, before calling it done.
5. Mishaal merges. A merge to `main` goes live.

## Rules that must not break

- A wrong helpline is the worst bug here. Phone numbers and web addresses live only in `content/contacts.json`. In text, write `{phone:contact-id}` or `{site:contact-id}`.
- A guide is `draft` (previews only), `untested` (live, with a note that nobody has tried it) or `published` (a person tried the steps and called its numbers). Mishaal allowed `untested` on 25 December 2026. Never drop the note without that check.
- Never set `calledOn` unless a person called the number. Never add a reviewer's name unless that person approved the text.
- Never weaken a rule in `src/content-rules/` to make a guide pass. Fix the guide.
- Never invent a step, fee, date or number. If no source supports it, leave it out.
- Editor notes never go in `content/`. The checks refuse unknown fields.
- Collect no personal data from readers. No third-party scripts except those the plan names.
- Text on the page is one action per step, 15 words a sentence, in words a first-time phone user knows.
- One idea per screen, centred, with one button. A step is one sentence and one picture. If a screen needs scrolling at 360 x 640 in English or Hindi, cut words. Only the library is a list that scrolls.
- Only the press of a button and the slide to the next screen move.
- Use `start` and `end` in CSS, never `left` and `right`, so Urdu mirrors by itself.

## Facts worth knowing

- Draft guides are built everywhere except on `main` (`showsGuide` in `src/content/show.ts`), so the live site shows only untested and published ones. High-risk translations also stay off `main` until enough people have checked them (`showsText`).
- Never add scroll snapping. It stops links inside a page from working on iPhones (WebKit bug 272079).
- The site has three parts, in this order: official, tech, everyday (`src/content/sections.ts`). Every area belongs to one. The library page lists and searches all guides on the phone itself, so nothing typed is sent.
- Pictures are drawn in `src/components/Picture.astro` and named in `src/content-rules/pictures.ts`. The logo font is Stack Sans Notch (Latin only). The main font is Noto Sans in every script, and Noto Nastaliq for Urdu. `scripts/make-fonts.ts` makes the files.
- Write `:lang()` with one language. Chrome ignores a rule with a list, such as `:lang(hi, mr)`.
- TypeScript stays on 6.0. `astro check` and `typescript-eslint` do not accept 7 yet.
- In Claude Code on the web, run browser tests with `CHROMIUM_PATH=/opt/pw-browsers/chromium`.
- Scripts run directly in Node, so relative imports in `.ts` files need the `.ts` ending and types must be erasable.
- `public/_headers` allows no inline scripts or styles, and tells search engines to stay away until launch.
- Cloudflare Pages project `kaise` builds this repository by itself: `main` goes to kaise.mishaalshetty.com, other branches to a preview on kaise-3qp.pages.dev (kaise.pages.dev is not ours). Going back a version is done in Cloudflare.
- `languages.ts` marks which languages a native speaker has checked. Only a person's check changes that.
