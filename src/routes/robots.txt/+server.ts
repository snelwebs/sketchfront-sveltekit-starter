/** robots.txt (prerendered): src/lib/server/seo-files.ts. */
import { robotsTxt } from '#lib/server/seo-files';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
  return new Response(robotsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
