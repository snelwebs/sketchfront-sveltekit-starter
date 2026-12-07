/**
 * The interface of a template package (template API 1; docs/TEMPLATE_PACKAGES.md). A package's template.ts exports a
 * default object of this type. Everything is optional: whatever a package leaves out is drawn by the starter.
 */
import type { SectionComponent } from '#lib/components/sections/registry';
import type { EntriesComponent } from '#lib/components/collections';

/** What a section component shows (docs/TEMPLATE_GUIDE.md, section 3). Same format as sections/contracts.json. */
export type SectionContract = { section: string[]; items: string[]; requiresAny: string[] };

export interface Template {
  /** The package's id: written as <html data-template="…"> so its stylesheet can scope rules. */
  id: string;
  /** Show the header's appearance control (Site default, Light, Dark), remembered in the browser. */
  appearanceControl?: boolean;
  /**
   * Show the whole menu in one row only when it fits, else the menu button (the phone menu), by measuring it in the
   * browser (adaptive-nav.ts). Style both layouts in styles.css: .site-header[data-nav-layout="wide" | "compact"].
   */
  adaptiveNav?: boolean;
  /**
   * Section components ({ section, site }), by the key they replace: a layout name ("FeaturesStyle13"), a design
   * variant ("features_or_services/rows") or a section type ("features_or_services").
   */
  sections?: Record<string, SectionComponent>;
  /** A contract for every key in sections (the build stops without one). */
  sectionContracts?: Record<string, SectionContract>;
  /** Collection list designs ({ entries, site, kind }), by design family ("blog"; "" for a collection without one). */
  collections?: Record<string, EntriesComponent>;
}
