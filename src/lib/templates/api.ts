/**
 * What a template package may import from the starter: `import { … } from '@sketchfront/sveltekit'` (vite.config.ts
 * alias). Keep packages to this list, so a package works with every SvelteKit starter that supports template API 1.
 */
import type { Json, SiteView } from '#lib/shared/types';
import { pageHref } from '#lib/shared/content';

export { Badge, Banner, Buttons, Card, Facts, Heading, Photo, PhotoFrame, Rich } from '#lib/components/parts';
export { default as Steps } from '#lib/components/sections/variants/Steps.svelte';
export { default as Quote } from '#lib/components/sections/variants/Quote.svelte';
export { has, image, pageHref, plain, safeHtml, shown, text } from '#lib/shared/content';
export type { Json, SiteView } from '#lib/shared/types';
export type { SectionContract, Template } from './types';

/** An entry's web address (with the trailing slash). */
export const entryAddress = (site: SiteView, kind: string, entry: Json) => pageHref(site.byId[`${kind}-${entry.id}`] ?? '');
