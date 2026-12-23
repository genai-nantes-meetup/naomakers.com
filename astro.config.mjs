// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// Static output (default). Deployed to Cloudflare Workers behind the
// naomakers.com custom domain, so no `base` is required. `site` powers canonical URLs and
// the generated sitemap.
export default defineConfig({
  site: 'https://naomakers.com',
  // Images are optimized at build time: no runtime Images binding is needed.
  adapter: cloudflare({ imageService: 'compile' }),
  // The adapter otherwise adds a SESSION KV binding; the site has no sessions.
  session: false,
  integrations: [sitemap()],
  env: {
    schema: {
      // PostHog project token, read client-side by `src/components/Analytics.astro`.
      // Public by design (it can only ingest events), kept out of the repo so it
      // can be rotated from Cloudflare. Optional on purpose: the GitHub Actions build
      // has no Cloudflare build variables and must keep passing without it —
      // the analytics snippet is then simply not emitted.
      PUBLIC_POSTHOG_KEY: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
    },
  },
});
