/**
 * The selected template package (alias @sketchfront/template: vite.config.ts, from sketchfront.template.json or
 * SKETCHFRONT_TEMPLATE) and the local palette overrides. Every package section must have a contract: the build stops
 * without one.
 */
import type { Template } from './types';
import selected from '@sketchfront/template';

export const template: Template = selected;

for (const key of Object.keys(template.sections ?? {})) {
  if (!Object.hasOwn(template.sectionContracts ?? {}, key)) {
    throw new Error(`No contract for section "${key}" in template "${template.id}": add it to its section-contracts.json (docs/TEMPLATE_GUIDE.md).`);
  }
}

/** Palette values from sketchfront.template.json "theme": they replace the matching CMS colorScheme values. */
export const palette: Record<string, string> = __SKETCHFRONT_THEME__;
