import { getContext, setContext } from 'svelte';
import type { FormTarget, Json } from '#lib/shared/types';

/** The page's published forms (by formGroup) and where they send, set by SitePage for SectionForm. */
type Forms = { forms: Record<string, Json>; target: FormTarget | null };
const KEY = Symbol('forms');

export const setForms = (forms: Forms) => setContext(KEY, forms);
export const getForms = (): Forms => getContext<Forms>(KEY) ?? { forms: {}, target: null };
