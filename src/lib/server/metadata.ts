/** The <head> of a page: title, description, indexing, canonical address, other languages, favicon. */
import type { Json, PageMeta } from '../shared/types';
import type { Site } from './snapshot';
import { addressIn, readData } from './snapshot';
import { pageHref, plain, text } from '../shared/content';
import { env } from './env';

/**
 * Where the site is published, for canonical links and the sitemap: SITE_URL, else what the host tells the build
 * (Vercel: VERCEL_PROJECT_PRODUCTION_URL, the project's production domain; Netlify: URL, the site's main address);
 * null when none is known.
 */
export function siteUrl(): string | null {
  const candidates = [
    env('SITE_URL'),
    env('VERCEL_PROJECT_PRODUCTION_URL') && `https://${env('VERCEL_PROJECT_PRODUCTION_URL').replace(/^https?:\/\//i, '')}`,
    env('NETLIFY') === 'true' ? env('URL') : '',
  ];
  for (const candidate of candidates) {
    const url = (candidate || '').replace(/\/+$/, '');
    if (/^https?:\/\/[^\s/]+/i.test(url)) return url;
  }
  return null;
}

export function pageMetadata(site: Site, address: string): PageMeta {
  const route = site.routes[address];
  const data = route ? readData<Json>(route.file, {}) : {};
  const siteName = text(site.settings.siteName) || site.website;
  const title = text(data.metaTitle) || text(data.title);
  const base = siteUrl();
  const alternates = base && site.languages.length > 1
    ? site.languages.map((language) => ({ lang: language.code, href: base + pageHref(addressIn(site, address, language.code)) }))
    : [];
  return {
    // The SEO title as the owner wrote it when it names the website already; else "<title> | <website>".
    title: !title ? siteName : title.toLowerCase().includes(siteName.toLowerCase()) ? title : `${title} | ${siteName}`,
    description: plain(data.metaDesc || data.shortDesc || site.settings.siteDescription, 300),
    noindex: site.settings.allowIndexing === false,
    favicon: typeof site.settings.siteFavicon === 'string' ? site.settings.siteFavicon : '',
    canonical: base ? base + pageHref(address) : '',
    alternates,
  };
}
