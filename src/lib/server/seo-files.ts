/**
 * robots.txt (follows the website's "Allow search engines": settings.allowIndexing) and sitemap.xml (every address,
 * when SITE_URL or the host says where the site is published; empty otherwise). Same file in the Nuxt, SvelteKit and
 * Angular starters.
 */
import { escapeHtml, pageHref } from '../shared/content';
import { allRoutes, getSite } from './snapshot';
import { siteUrl } from './metadata';

export function robotsTxt(): string {
  const allow = getSite().settings.allowIndexing !== false;
  const base = siteUrl();
  const lines = ['User-Agent: *', allow ? 'Allow: /' : 'Disallow: /'];
  if (allow && base) lines.push('', `Sitemap: ${base}/sitemap.xml`);
  return `${lines.join('\n')}\n`;
}

export function sitemapXml(): string {
  const base = siteUrl();
  const urls = base ? Object.values(allRoutes()).flatMap((list) => Object.keys(list).map((address) => base + pageHref(address))) : [];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + urls.map((url) => `<url>\n<loc>${escapeHtml(encodeURI(url))}</loc>\n</url>`).join('\n')
    + '\n</urlset>\n';
}
