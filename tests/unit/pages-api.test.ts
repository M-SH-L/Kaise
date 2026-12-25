import { describe, expect, it } from 'vitest';
import { pageFault, previousDeployment, type Deployment } from '../../scripts/pages-api.ts';

const deployment = (id: string, day: number, change: Partial<Deployment> = {}): Deployment => ({
  id,
  created_on: `2026-12-${day}T10:00:00Z`,
  environment: 'production',
  latest_stage: { name: 'deploy', status: 'success' },
  ...change,
});

describe('previousDeployment', () => {
  const all = [
    deployment('newer', 25),
    deployment('live', 24),
    deployment('failed', 23, { latest_stage: { name: 'deploy', status: 'failure' } }),
    deployment('preview', 22, { environment: 'preview' }),
    deployment('older', 20),
    deployment('good', 21),
  ];

  it('picks the newest good version before the live one', () => {
    expect(previousDeployment(all, 'live')?.id).toBe('good');
  });

  it('finds nothing when there is no earlier version', () => {
    expect(previousDeployment(all, 'older')).toBeUndefined();
    expect(previousDeployment(all, 'missing')).toBeUndefined();
  });
});

describe('pageFault', () => {
  const html = '<html lang="hi" dir="ltr"><link hreflang="x-default">';

  it('passes a good page and names a bad one', () => {
    expect(pageFault('/hi/', 200, html)).toBeUndefined();
    expect(pageFault('/hi/', 500, html)).toContain('500');
    expect(pageFault('/ta/', 200, html)).toContain('"ta"');
    expect(pageFault('/hi/', 200, '<html lang="hi">')).toContain('other languages');
  });
});
