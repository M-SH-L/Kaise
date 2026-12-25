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
| `scripts/`                   | Content check and live-site check                            |

## Deployment

Cloudflare Pages is connected to this repository and builds every push with `pnpm build`. A merge to `main` goes live. Other branches get a preview address. No keys are stored in GitHub.

After a merge, the "Checks" workflow waits for the new version and opens five live pages. If one is wrong the workflow fails, and the previous version must be put back by hand: in Cloudflare, open the `kaise` project, then Deployments, and choose "Rollback" on the last good one.
