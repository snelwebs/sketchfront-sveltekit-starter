/**
 * The website's content, read from snapshot/ at build time (the "sketchfront-api-snapshot" folder: `npm run fetch`, or
 * the api/ folder of the website download). Server only: these functions read files, they never run in the browser.
 *
 * Each snapshot file is a Websites API answer as it is ({ status, status_message, data }). routes.json maps every web
 * address, per language, to its kind and files: { "/about": { kind: "page", id: 21, file: "en/page/21.json",
 * sections: "en/page/sections/21.json" } }. Kinds: page, collection, category, entry, page-entry.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { env } from './env';

import type { Json, Language, Route } from '../shared/types';

export type { Json, Language, Route };

/** Everything about the website in one language. */
export type Site = {
  lang: string;
  defaultLang: string;
  isDefault: boolean;
  /** "" for the default language, "/nl" for the others. */
  prefix: string;
  languages: Language[];
  /** The website's address (manifest.website): forms send to it unless SKETCHFRONT_SITE says otherwise. */
  website: string;
  settings: Json;
  navigation: Json[];
  routes: Record<string, Route>;
  allRoutes: Record<string, Record<string, Route>>;
  /** "page-12", "collection-3", "category-7", "entry-40", "page-entry-15" → web address. */
  byId: Record<string, string>;
};

const DIR = path.resolve(process.cwd(), env('SKETCHFRONT_SNAPSHOT') || 'snapshot');
const cache = new Map<string, unknown>();

/** A snapshot file as parsed JSON, or null when it is missing. */
export function readFile(file: string | undefined | null): Json | null {
  if (!file) return null;
  const full = path.resolve(DIR, file);
  // Only files inside the snapshot folder.
  if (!full.startsWith(DIR + path.sep)) return null;
  if (!cache.has(full)) {
    cache.set(full, existsSync(full) ? JSON.parse(readFileSync(full, 'utf8')) : null);
  }
  return cache.get(full) as Json | null;
}

/** The content of a snapshot file (its answer's data), or the fallback. */
export function readData<T = Json>(file: string | undefined | null, fallback: T): T {
  return (readFile(file)?.data as T) ?? fallback;
}

export function hasSnapshot(): boolean {
  return existsSync(path.join(DIR, 'routes.json'));
}

export function allRoutes(): Record<string, Record<string, Route>> {
  return (readFile('routes.json') as Record<string, Record<string, Route>> | null) ?? {};
}

export function manifest(): Json {
  return readFile('manifest.json') ?? {};
}

export function defaultLanguage(): string {
  return manifest().defaultLanguage || 'en';
}

const sites = new Map<string, Site>();

/** The website in a language (the default language when none is given). */
export function getSite(language?: string): Site {
  const defaultLang = defaultLanguage();
  const lang = language || defaultLang;
  const cached = sites.get(lang);
  if (cached) return cached;
  const routes = allRoutes();
  const mine = routes[lang] ?? {};
  const byId: Record<string, string> = {};
  for (const [address, route] of Object.entries(mine)) byId[`${route.kind}-${route.id}`] = address;
  const site: Site = {
    lang,
    defaultLang,
    isDefault: lang === defaultLang,
    prefix: lang === defaultLang ? '' : `/${lang}`,
    languages: manifest().languages ?? [],
    website: manifest().website ?? '',
    settings: readData(`${lang}/settings.json`, {}),
    navigation: readData(`${lang}/navigation.json`, []),
    routes: mine,
    allRoutes: routes,
    byId,
  };
  sites.set(lang, site);
  return site;
}

/** The language and route of a web address ("/nl/over-ons"), or null. */
export function findRoute(address: string): { lang: string; route: Route } | null {
  for (const [lang, list] of Object.entries(allRoutes())) {
    if (list[address]) return { lang, route: list[address] };
  }
  return null;
}

/** The address of the same page, collection or entry in another language (or that language's home page). */
export function addressIn(site: Site, current: string, lang: string): string {
  const here = site.routes[current];
  const other = site.allRoutes[lang] ?? {};
  if (here) {
    for (const [address, route] of Object.entries(other)) {
      if (route.kind === here.kind && String(route.id) === String(here.id)) return address;
    }
  }
  return lang === site.defaultLang ? '/' : `/${lang}`;
}
