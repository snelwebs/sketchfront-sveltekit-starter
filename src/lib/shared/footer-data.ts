/**
 * What every footer design shows, in one place: the footer's title, subtitle and text (settings.footer), the site's
 * name and logo, the pages of the menu's top level, the contact details, the social links (http(s) only), the legal
 * pages and the copyright line. Same as the Hugo and Next.js starters.
 */
import type { Json, SiteView } from './types';
import { href, pageHref, text } from './content';

const KIND: Record<string, string> = { page: 'page', 'sub-page': 'page', collection: 'collection', 'collection-category': 'category' };

export type Link = { title: string; address: string };
export type FooterData = {
  title: string; subtitle: string; text: unknown; name: string; logo: string; home: string;
  pages: Link[]; email: string; phone: string; address: string;
  social: { name: string; url: string }[]; legal: Link[]; copyright: string;
};

export function footerData(site: SiteView): FooterData {
  const s = site.settings;
  const footer = (s.footer ?? {}) as Json;
  const name = text(s.siteName) || site.website;
  const addressOf = (item: Json) => site.byId[`${KIND[item.type] ?? 'page'}-${item.id}`];
  const pages = (site.navigation ?? [])
    .filter((item: Json) => item.showInNavigation === 'yes' && addressOf(item))
    .map((item: Json) => ({ title: text(item.title), address: pageHref(addressOf(item) ?? '') }));
  const social = Object.entries((s.siteSocialLinks ?? {}) as Record<string, string>)
    .filter(([, url]) => /^https?:\/\//i.test(String(url ?? '')))
    .map(([key, url]) => ({ name: key.charAt(0).toUpperCase() + key.slice(1), url }));
  const legal = (Array.isArray(s.legalPages) ? s.legalPages : []).map((page: Json) => ({ title: text(page.title), address: href(page.path, site.prefix) }));
  return {
    title: text(footer.title) || name,
    subtitle: text(footer.subTitle),
    text: footer.shortDesc,
    name,
    logo: text(s.siteLogo),
    home: pageHref(site.prefix || '/'),
    pages,
    email: text(s.siteEmail),
    phone: text(s.sitePhone),
    address: text(s.siteAddress),
    social,
    legal,
    copyright: `© ${new Date().getFullYear()} ${name}`,
  };
}
