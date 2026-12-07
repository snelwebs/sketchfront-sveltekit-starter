/**
 * Which component draws a section. First found: BY_LAYOUT[layoutName] (a design of your own for one of the website's
 * layouts, e.g. "FeaturesStyle20"), the selected template package's component (by layout name, mapped variant or
 * section type: src/lib/templates/active.ts; its contracts in its section-contracts.json), the layout's design variant
 * (variants.json → BY_VARIANT), BY_TYPE[subsectionType], Generic.
 *
 * Every component has a contract in contracts.json (same key): what it shows. The section is left out when the
 * contract requires content it does not have (requiresAny), as Sketchfront's own website does; Section.svelte then writes
 * a hidden marker with the reason (for npm run check:content). Otherwise the component is followed by Extras: the
 * content it does not show. docs/TEMPLATE_GUIDE.md.
 */
import type { Component } from 'svelte';
import type { Json, SiteView } from '#lib/shared/types';
import { has } from '#lib/shared/content';
import AboutOrContacts from './AboutOrContacts.svelte';
import Content from './Content.svelte';
import Cta from './Cta.svelte';
import Faq from './Faq.svelte';
import FeaturesOrServices from './FeaturesOrServices.svelte';
import FormSection from './FormSection.svelte';
import Generic from './Generic.svelte';
import Headers from './Headers.svelte';
import HowItWorks from './HowItWorks.svelte';
import LogoCloudsStats from './LogoCloudsStats.svelte';
import PortfolioOrProjects from './PortfolioOrProjects.svelte';
import TabsSection from './TabsSection.svelte';
import Teams from './Teams.svelte';
import Testimonials from './Testimonials.svelte';
import CtaCard from './variants/CtaCard.svelte';
import CtaSplit from './variants/CtaSplit.svelte';
import AboutStory from './variants/AboutStory.svelte';
import TeamsCards from './variants/TeamsCards.svelte';
import StepsTimeline from './variants/StepsTimeline.svelte';
import StepsSplit from './variants/StepsSplit.svelte';
import FeaturesRows from './variants/FeaturesRows.svelte';
import FeaturesIcons from './variants/FeaturesIcons.svelte';
import TestimonialsFeatured from './variants/TestimonialsFeatured.svelte';
import TestimonialsList from './variants/TestimonialsList.svelte';
import HeaderSplit from './variants/HeaderSplit.svelte';
import HeaderCentered from './variants/HeaderCentered.svelte';
import HeaderCards from './variants/HeaderCards.svelte';
import FaqColumns from './variants/FaqColumns.svelte';
import FaqSplit from './variants/FaqSplit.svelte';
import StatsBand from './variants/StatsBand.svelte';
import ProjectRows from './variants/ProjectRows.svelte';
import ContentAside from './variants/ContentAside.svelte';
import ContentNote from './variants/ContentNote.svelte';
import FormCentered from './variants/FormCentered.svelte';
import FormPhoto from './variants/FormPhoto.svelte';
import variantMap from './variants.json';
import contracts from './contracts.json';
import { template } from '#lib/templates/active';

/** A section component: takes { section, site }. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SectionComponent = Component<{ section: Json; site: SiteView }, any, any>;

export type Contract = { section: string[]; items: string[]; requiresAny: string[] };
const CONTRACTS = contracts as unknown as Record<string, Contract>;

export const BY_TYPE: Record<string, SectionComponent> = {
  headers: Headers,
  about_or_contacts: AboutOrContacts,
  cta: Cta,
  content: Content,
  faq: Faq,
  features_or_services: FeaturesOrServices,
  how_does_works: HowItWorks,
  logo_clouds_stats: LogoCloudsStats,
  portfolio_or_projects: PortfolioOrProjects,
  tabs: TabsSection,
  teams: Teams,
  testimonials_or_reviews: Testimonials,
  form: FormSection,
};

/**
 * Design variants: a few designs per type, each of Sketchfront's layouts mapped to the closest one in variants.json
 * (lower-case layout name → "<type>/<variant>", or "default" for the type's own component). Same map and designs as
 * the other starters.
 */
export const BY_VARIANT: Record<string, SectionComponent> = {
  'cta/card': CtaCard,
  'cta/split': CtaSplit,
  'about_or_contacts/story': AboutStory,
  'teams/cards': TeamsCards,
  'how_does_works/timeline': StepsTimeline,
  'how_does_works/split': StepsSplit,
  'features_or_services/rows': FeaturesRows,
  'features_or_services/icons': FeaturesIcons,
  'testimonials_or_reviews/featured': TestimonialsFeatured,
  'testimonials_or_reviews/list': TestimonialsList,
  'headers/split': HeaderSplit,
  'headers/centered': HeaderCentered,
  'headers/cards': HeaderCards,
  'faq/columns': FaqColumns,
  'faq/split': FaqSplit,
  'logo_clouds_stats/band': StatsBand,
  'portfolio_or_projects/rows': ProjectRows,
  'content/aside': ContentAside,
  'content/note': ContentNote,
  'form/centered': FormCentered,
  'form/photo': FormPhoto,
};
const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

/** Your own designs by the website's layout name, e.g. { FeaturesStyle20: MyFeatures }: used before the variants. */
export const BY_LAYOUT: Record<string, SectionComponent> = {};

/** Which component draws a section, its contract, and whether the section is shown (also used by the page's section navigation). */
export function chooseSection(section: Json) {
  const type = String(section.subsectionType || 'generic');
  const layout = String(section.layoutName || 'default');
  const variant = VARIANTS[layout.toLowerCase()];
  const packaged = template.sections ?? {};
  const packageKey = BY_LAYOUT[layout] ? undefined : [layout, variant, type].find((candidate) => candidate && packaged[candidate]);
  if (packageKey) {
    const contract = template.sectionContracts![packageKey]!;
    const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
    return { type, layout, key: `${template.id}:${packageKey}`, component: packaged[packageKey]!, contract, show };
  }
  const key = BY_LAYOUT[layout] ? layout : variant && BY_VARIANT[variant] ? variant : BY_TYPE[type] ? type : 'generic';
  const component = BY_LAYOUT[layout] ?? BY_VARIANT[key] ?? BY_TYPE[type] ?? Generic;
  const contract = CONTRACTS[key];
  if (!contract) throw new Error(`No contract for the section component "${key}": add it to src/lib/components/sections/contracts.json (docs/TEMPLATE_GUIDE.md).`);
  const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
  return { type, layout, key, component, contract, show };
}
