/** The footer designs (sections/variants.json: footerstyleN → footers/<variant>); FooterColumns is the default. */
import type { Component } from 'svelte';
import type { FooterData } from '#lib/shared/footer-data';
import variantMap from '../sections/variants.json';
import FooterColumns from './FooterColumns.svelte';
import FooterCentered from './FooterCentered.svelte';
import FooterBar from './FooterBar.svelte';
import FooterContact from './FooterContact.svelte';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FooterComponent = Component<{ footer: FooterData }, any, any>;

/** Your own footers by the website's footer layout name, e.g. { FooterStyle4: MyFooter }. A footer takes { footer }. */
export const BY_FOOTER_LAYOUT: Record<string, FooterComponent> = {};

const BY_FOOTER_VARIANT: Record<string, FooterComponent> = {
  'footers/centered': FooterCentered,
  'footers/bar': FooterBar,
  'footers/contact': FooterContact,
};

const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

export function chooseFooter(layout: string): FooterComponent {
  return BY_FOOTER_LAYOUT[layout] ?? BY_FOOTER_VARIANT[VARIANTS[layout.toLowerCase()] ?? ''] ?? FooterColumns;
}
