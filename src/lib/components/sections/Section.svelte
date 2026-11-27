<script lang="ts">
  /**
   * One section of a page, drawn by the component chooseSection() picks (registry.ts), followed by Extras; left out,
   * with a hidden marker giving the reason, when its contract requires content it does not have. Wrapped in
   * <section class="section section-<type> layout-<LayoutName>">.
   */
  import type { Json, SiteView } from '#lib/shared/types';
  import { chooseSection } from './registry';
  import Extras from './Extras.svelte';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const chosen = $derived(chooseSection(section));
  const Component = $derived(chosen.component);
</script>

{#if chosen.show}
  <section id={`section-${section.id}`} class={`section section-${chosen.type} layout-${chosen.layout}`} data-template={chosen.key}>
    <Component {section} {site} />
    <Extras {section} {site} shows={chosen.contract.section} />
  </section>
{:else}
  <span hidden data-hidden-section={String(section.id)} data-template={chosen.key} data-reason={`needs ${chosen.contract.requiresAny.join(' or ')}`}></span>
{/if}
