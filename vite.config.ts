/**
 * A static site (`npm run build` → dist/): every web address of the website is a page prerendered from snapshot/ at
 * build time (src/routes/[...slug]: its entries() lists them). No server at runtime, nothing secret in the output: the
 * content key is only used by `npm run fetch`. SvelteKit's configuration lives here (since SvelteKit 3).
 */
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      // No fallback page: every address is prerendered, and dist/404.html is the real 404 page (src/routes/404).
      adapter: adapter({ pages: 'dist', assets: 'dist', strict: true }),
      prerender: {
        // Every address comes from entries() in src/routes/[...slug]/+page.server.ts; no crawling needed.
        crawl: false,
        entries: ['*'],
        handleHttpError: 'fail',
      },
    }),
  ],
});
