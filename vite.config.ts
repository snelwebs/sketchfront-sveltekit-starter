/**
 * A static site (`npm run build` → dist/): every web address of the website is a page prerendered from snapshot/ at
 * build time (src/routes/[...slug]: its entries() lists them). No server at runtime, nothing secret in the output: the
 * content key is only used by `npm run fetch`. SvelteKit's configuration lives here (since SvelteKit 3).
 */
import path from 'node:path';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';
import { selectedTemplate, templateConfigPath, templateTheme } from './scripts/template-selection.mjs';

// The template package (docs/TEMPLATE_PACKAGES.md): sketchfront.template.json or SKETCHFRONT_TEMPLATE; null = default.
const template = selectedTemplate();
const templates = path.resolve('src/lib/templates');

/** Saving, creating or deleting the selection file restarts `vite dev` with the new selection. */
const templateSelection: Plugin = {
  name: 'sketchfront-template-selection',
  configureServer(server) {
    server.watcher.add(templateConfigPath);
    server.watcher.on('all', (_event, file) => {
      if (path.resolve(file) === templateConfigPath) server.restart();
    });
  },
};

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
    templateSelection,
  ],
  resolve: {
    // Typechecking sees these through tsconfig.json "paths" (the default; a package's own template.ts is checked as is).
    alias: {
      '@sketchfront/template': template ? path.join(template.folder, 'template.ts') : path.join(templates, 'default.ts'),
      '@sketchfront/template-styles': template ? path.join(template.folder, 'styles.css') : path.join(templates, 'default.css'),
      // What a package imports from the starter (src/lib/templates/api.ts).
      '@sketchfront/sveltekit': path.join(templates, 'api.ts'),
    },
  },
  define: { __SKETCHFRONT_THEME__: JSON.stringify(templateTheme()) },
  // An installed package ships its source: compile it like the project's own.
  ssr: { noExternal: template?.installed ? [template.manifest.name] : [] },
});
