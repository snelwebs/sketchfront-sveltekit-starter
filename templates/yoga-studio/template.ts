import type { SectionContract, Template } from '@sketchfront/sveltekit';
import sectionContracts from './section-contracts.json';
import StudioHero from './sections/StudioHero.svelte';
import StudioServices from './sections/StudioServices.svelte';
import StudioPractice from './sections/StudioPractice.svelte';
import StudioTestimonials from './sections/StudioTestimonials.svelte';
import StudioStats from './sections/StudioStats.svelte';
import StudioTeam from './sections/StudioTeam.svelte';
import Editorial from './collections/Editorial.svelte';

/**
 * Yoga Studio: keyed by section type, so every layout of these types uses the package (the project's own BY_LAYOUT
 * still wins). Other types, the menu, footer, page and entry routes stay with the starter and get the package styles.
 */
export default {
  id: 'yoga-studio',
  appearanceControl: true,
  adaptiveNav: true,
  sections: {
    headers: StudioHero,
    features_or_services: StudioServices,
    how_does_works: StudioPractice,
    testimonials_or_reviews: StudioTestimonials,
    logo_clouds_stats: StudioStats,
    teams: StudioTeam,
  },
  sectionContracts: sectionContracts as unknown as Record<string, SectionContract>,
  collections: { blog: Editorial, services: Editorial, '': Editorial },
} satisfies Template;
