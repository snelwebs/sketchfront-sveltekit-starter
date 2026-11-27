/**
 * The shapes of the website's content and of what a page receives. Shared by the build-time code (server/lib/) and the
 * components (app/), which only ever see a View: everything one page needs, gathered at build time (server/lib/view.ts).
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Json = Record<string, any>;

export type Route = {
  kind: 'page' | 'collection' | 'category' | 'entry' | 'page-entry';
  id: number | string;
  file: string;
  sections?: string;
  entries?: string;
  collection?: number | string;
  page?: number | string;
};

export type Language = { code: string; name: string | null; nativeName: string | null; isDefault: boolean };

/** The website in one language, as the components get it. */
export type SiteView = {
  lang: string;
  defaultLang: string;
  isDefault: boolean;
  /** "" for the default language, "/nl" for the others. */
  prefix: string;
  languages: Language[];
  /** The website's address (manifest.website). */
  website: string;
  settings: Json;
  navigation: Json[];
  /** "page-12", "collection-3", "category-7", "entry-40", "page-entry-15" → web address. */
  byId: Record<string, string>;
};

/** The <head> of a page. */
export type PageMeta = {
  title: string;
  description: string;
  noindex: boolean;
  favicon: string;
  canonical: string;
  /** The same page in each language: hreflang → address. */
  alternates: { lang: string; href: string }[];
};

/** A language link in the menu: the same page in that language (or that language's home page). */
export type LanguageLink = { code: string; name: string; href: string; current: boolean };

/** Where the forms send their messages (public: no key). */
export type FormTarget = { api: string; website: string; locale: string };

/** Everything one web address needs, gathered at build time. */
export type View = {
  address: string;
  /** False before the first `npm run fetch`: the page says how to get the content. */
  hasContent: boolean;
  /** False for an address the website does not have (the 404 page). */
  found: boolean;
  site: SiteView;
  meta: PageMeta;
  languages: LanguageLink[];
  formTarget: FormTarget;
  /** The published forms the page's sections use, by their formGroup. */
  forms: Record<string, Json>;
  kind: Route['kind'] | null;
  page?: {
    data: Json;
    /** Its shown sections, in order. */
    sections: Json[];
    /** Its own entries. */
    entries: Json[];
    /** The pages one level under it (shown when its page-layout contract says so). */
    subPages: { address: string; data: Json }[];
    isHome: boolean;
  };
  collection?: {
    /** The collection or category. */
    data: Json;
    /** The collection (for a category: its collection). */
    root: Json;
    entries: Json[];
  };
  entry?: {
    data: Json;
    /** The way back: its category, collection or page, and that one's title. */
    back: string;
    backTitle: string;
  };
};
