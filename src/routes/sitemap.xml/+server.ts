/** sitemap.xml (prerendered): src/lib/server/seo-files.ts. */
import { sitemapXml } from '#lib/server/seo-files';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
  return new Response(sitemapXml(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
