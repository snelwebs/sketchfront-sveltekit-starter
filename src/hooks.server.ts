/**
 * The <html> element's language and colour scheme for each page (app.html has %site.html-attributes%): the website's
 * language at that address and whether its colour scheme has a dark background. Runs while prerendering.
 */
import type { Handle } from '@sveltejs/kit/hooks';
import { viewFor } from '#lib/server/view';
import { escapeHtml } from '#lib/shared/content';
import { palette, template } from '#lib/templates/active';

export const handle: Handle = async ({ event, resolve }) => {
  const view = viewFor(event.url.pathname);
  // The CMS background, or sketchfront.template.json "theme".baseBackground (docs/TEMPLATE_PACKAGES.md).
  const background = (palette.baseBackground ?? view.site.settings.colorScheme?.baseBackground) === 'dark' ? 'dark' : 'light';
  const attributes = `lang="${escapeHtml(view.site.lang)}" data-background="${background}" data-template="${escapeHtml(template.id)}"`
    + (template.appearanceControl ? ` data-site-background="${background}"` : '');
  return resolve(event, { transformPageChunk: ({ html }) => html.replace('%site.html-attributes%', attributes) });
};
