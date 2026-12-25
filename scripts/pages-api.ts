/** The few Cloudflare Pages calls the deployment needs. */
export interface Deployment {
  id: string;
  created_on: string;
  environment: 'production' | 'preview';
  latest_stage: { name: string; status: string };
}

/** The newest successful production deployment older than the live one. */
export function previousDeployment(all: Deployment[], liveId: string): Deployment | undefined {
  const live = all.find((deployment) => deployment.id === liveId);
  if (!live) return undefined;
  return all
    .filter(
      (deployment) =>
        deployment.environment === 'production' &&
        deployment.latest_stage.name === 'deploy' &&
        deployment.latest_stage.status === 'success' &&
        Date.parse(deployment.created_on) < Date.parse(live.created_on),
    )
    .sort((a, b) => Date.parse(b.created_on) - Date.parse(a.created_on))[0];
}

/** What is wrong with a live page, or nothing if it is fine. */
export function pageFault(path: string, status: number, html: string): string | undefined {
  if (status !== 200) return `${path} answered ${status}`;
  const lang = path.split('/')[1] || 'en';
  if (!html.includes(`<html lang="${lang}"`)) return `${path} is not marked as "${lang}"`;
  if (!html.includes('hreflang="x-default"')) return `${path} has no links to other languages`;
  return undefined;
}
