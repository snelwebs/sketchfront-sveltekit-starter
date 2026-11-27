/**
 * The <html> element's language and colour scheme for each page (app.html has %site.html-attributes%): the website's
 * language at that address and whether its colour scheme has a dark background. Runs while prerendering.
 */
import type { Handle } from '@sveltejs/kit/hooks';
import { viewFor } from '#lib/server/view';
import { escapeHtml } from '#lib/shared/content';

export const handle: Handle = async ({ event, resolve }) => {
  const view = viewFor(event.url.pathname);
  const dark = view.site.settings.colorScheme?.baseBackground === 'dark';
  const attributes = `lang="${escapeHtml(view.site.lang)}" data-background="${dark ? 'dark' : 'light'}"`;
  return resolve(event, { transformPageChunk: ({ html }) => html.replace('%site.html-attributes%', attributes) });
};
