import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kaise.mishaalshetty.com',
  output: 'static',
  trailingSlash: 'always',
  // The security policy in public/_headers allows no inline styles.
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
