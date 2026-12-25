/**
 * Run after a deployment:
 *   pnpm pages smoke      open five live pages and fail if one is wrong
 *   pnpm pages rollback   put the previous version live again
 */
import { pageFault, previousDeployment, type Deployment } from './pages-api.ts';

const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
const project = process.env['PAGES_PROJECT'] ?? 'kaise';
const livePages = ['/', '/en/', '/hi/', '/ta/', '/ur/'];

async function api<T>(path: string, method = 'GET'): Promise<T> {
  if (!account || !token) throw new Error('Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN');
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/${project}${path}`,
    { method, headers: { Authorization: `Bearer ${token}` } },
  );
  const body = (await response.json()) as { success: boolean; result: T; errors: unknown };
  if (!body.success)
    throw new Error(`Cloudflare ${method} ${path}: ${JSON.stringify(body.errors)}`);
  return body.result;
}

const getProject = () => api<{ subdomain: string; canonical_deployment: Deployment | null }>('');

async function smoke() {
  const { subdomain } = await getProject();
  const host = subdomain.includes('.') ? subdomain : `${subdomain}.pages.dev`;
  let faults: string[] = [];
  // A new version can take a few seconds to reach every Cloudflare location.
  for (let attempt = 1; attempt <= 5; attempt++) {
    const results = await Promise.all(
      livePages.map(async (path) => {
        const response = await fetch(`https://${host}${path}`, { redirect: 'manual' });
        return pageFault(path, response.status, await response.text());
      }),
    );
    faults = results.filter((fault) => fault !== undefined);
    if (faults.length === 0) {
      console.log(`${livePages.length} live pages are fine at https://${host}`);
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
  throw new Error(`Live site is broken: ${faults.join('; ')}`);
}

async function rollback() {
  const { canonical_deployment: live } = await getProject();
  if (!live) throw new Error('Nothing is live yet');
  const all = await api<Deployment[]>('/deployments?env=production&per_page=25');
  const target = previousDeployment(all, live.id);
  if (!target) throw new Error('There is no earlier version to go back to');
  await api(`/deployments/${target.id}/rollback`, 'POST');
  console.log(`Live again: ${target.id} from ${target.created_on}`);
}

const commands: Record<string, () => Promise<void>> = { smoke, rollback };
const command = commands[process.argv[2] ?? ''];
if (!command) throw new Error('Use: pnpm pages smoke, or pnpm pages rollback');
await command();
