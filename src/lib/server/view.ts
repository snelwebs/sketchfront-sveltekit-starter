/**
 * Everything one web address needs, gathered at build time from snapshot/ (the only code that reads it, with
 * snapshot.ts): the website in the page's language, the <head>, the language links, the route's own data (page and its
 * sections, entries and sub-pages; collection or category and its entries; entry and its way back) and the forms its
 * sections use. The components only display a View, so they run the same on the server and in the browser.
 * Same file in the Nuxt, SvelteKit and Angular starters.
 */
import type { Json, LanguageLink, SiteView, View } from '../shared/types';
import { pageHref, shown, text } from '../shared/content';
import { addressIn, allRoutes, findRoute, getSite, hasSnapshot, readData, type Site } from './snapshot';
import { pageMetadata } from './metadata';
import { formSettings } from './forms';

/** Every web address of the website, in every language ("/" first), as written in snapshot/routes.json. */
export function allAddresses(): string[] {
  const addresses = new Set<string>(['/']);
  for (const list of Object.values(allRoutes())) for (const address of Object.keys(list)) addresses.add(address);
  return [...addresses];
}

/** "/about/" or "about" → "/about" (the form routes.json uses). */
export function normalizeAddress(input: string): string {
  const parts = (String(input ?? '').split('?')[0] ?? '').split('/').filter(Boolean).map((part) => {
    try { return decodeURIComponent(part); } catch { return part; }
  });
  return `/${parts.join('/')}`;
}

function siteView(site: Site): SiteView {
  const { lang, defaultLang, isDefault, prefix, languages, website, settings, navigation, byId } = site;
  return { lang, defaultLang, isDefault, prefix, languages, website, settings, navigation, byId };
}

function languageLinks(site: Site, address: string): LanguageLink[] {
  if (site.languages.length < 2) return [];
  return site.languages.map((language) => ({
    code: language.code,
    name: language.nativeName ?? language.name ?? language.code,
    href: pageHref(addressIn(site, address, language.code)),
    current: language.code === site.lang,
  }));
}

/** The forms the sections use (formGroup → snapshot <lang>/settings/form/<group>.json). */
function formsOf(site: Site, sections: Json[]): Record<string, Json> {
  const forms: Record<string, Json> = {};
  for (const section of sections) {
    const group = String(section.formGroup ?? '').replace(/[^A-Za-z0-9._-]+/g, '-');
    if (!group || forms[group]) continue;
    const form = readData<Json>(`${site.lang}/settings/form/${group}.json`, {});
    if (Array.isArray(form.fields)) forms[group] = form;
  }
  return forms;
}

/** The View of a web address; for an address the website does not have, the 404 page's (found: false). */
export function viewFor(input: string): View {
  const address = normalizeAddress(input);
  const hasContent = hasSnapshot();
  const found = hasContent ? findRoute(address) : null;
  const site = getSite(found?.lang);
  const siteName = text(site.settings.siteName) || site.website;
  const base: View = {
    address,
    hasContent,
    found: !!found,
    site: siteView(site),
    meta: found
      ? pageMetadata(site, address)
      : { title: siteName ? `This page does not exist | ${siteName}` : 'This page does not exist', description: '', noindex: true, favicon: '', canonical: '', alternates: [] },
    languages: languageLinks(site, found ? address : ''),
    formTarget: formSettings(site),
    forms: {},
    kind: found?.route.kind ?? null,
  };
  if (!found) return base;
  const route = found.route;

  if (route.kind === 'page') {
    const sections = shown(readData<Json[]>(route.sections, []));
    const prefix = `${address.replace(/\/$/, '')}/`;
    const subPages = Object.entries(site.routes)
      .filter(([child, r]) => r.kind === 'page' && child.startsWith(prefix) && !child.slice(prefix.length).includes('/'))
      .map(([child, r]) => ({ address: child, data: readData<Json>(r.file, {}) }));
    return {
      ...base,
      forms: formsOf(site, sections),
      page: {
        data: readData<Json>(route.file, {}),
        sections,
        entries: route.entries ? readData<Json>(route.entries, {}).results ?? [] : [],
        subPages,
        isHome: address === (site.prefix || '/'),
      },
    };
  }

  if (route.kind === 'collection' || route.kind === 'category') {
    const data = readData<Json>(route.file, {});
    const root = route.kind === 'category' && data.rootModule?.id
      ? readData<Json>(`${site.lang}/collections/${data.rootModule.id}.json`, data)
      : data;
    return { ...base, collection: { data, root, entries: route.entries ? readData<Json>(route.entries, {}).results ?? [] : [] } };
  }

  // An entry of a collection or of a page.
  const entry = readData<Json>(route.file, {});
  let back = '';
  if (route.collection !== undefined) back = site.byId[`collection-${route.collection}`] ?? '';
  if (route.page !== undefined) back = site.byId[`page-${route.page}`] ?? back;
  const category = entry.catId ? site.byId[`category-${entry.catId}`] : undefined;
  if (category) back = category;
  const backTitle = text(entry.catTitle) || (back ? text(readData<Json>(site.routes[back]?.file, {}).title) : '');
  return { ...base, entry: { data: entry, back, backTitle } };
}
