import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kaise.mishaalshetty.com',
  output: 'static',
  trailingSlash: 'always',
  // The security policy in public/_headers allows no inline styles or scripts.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
