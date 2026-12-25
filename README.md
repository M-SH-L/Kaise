# Kaise

Kaise ("how" in Hindi) is a free website that explains everyday processes in simple words, in English and 12 Indian languages: government papers, banking, phones, the internet and AI.

Kaise is not the government, a bank or a company. The site is being built and has no guides yet.

## Run it

You need Node 24 and pnpm 10.

```sh
pnpm install
pnpm dev
```

`pnpm verify` runs every check that a pull request must pass. The first time, run `pnpm exec playwright install chromium`, or set `CHROMIUM_PATH` to a browser you already have.

## Where things are

| Folder                       | What it holds                                                |
| ---------------------------- | ------------------------------------------------------------ |
| `content/contacts.json`      | Every helpline and official website, once                    |
| `content/guides/<guide-id>/` | `guide.json`, plus one text file per language (`en.json`, …) |
| `content/glossary/`          | Fixed word list per language                                 |
| `src/content-rules/`         | The rules every guide must pass, run by every build          |
| `src/i18n/`                  | The 13 languages and the words of the site itself            |
| `scripts/`                   | Content check, live-site check and rollback                  |

## Deployment

A merge to `main` goes live on Cloudflare Pages. Pull requests from this repository get a preview address. Both need two repository secrets:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`, with the permission Account > Cloudflare Pages > Edit

Without them, the checks still run and nothing is deployed.

After each deployment five live pages are opened. If one is wrong, the previous version goes live again. To go back by hand, run the "Checks and deployment" workflow with "Put the previous version live again" ticked.
