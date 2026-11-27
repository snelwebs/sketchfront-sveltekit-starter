<script lang="ts">
  /** headers/cards: the hero, then the items as cards. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image, shown } from '#lib/shared/content';
  import HeroText from './HeroText.svelte';
  import { Card, PhotoFrame } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
</script>

<div class="v-hero-soft">
  <div class={['container v-split', { 'v-split-solo v-center': !image(section) }]}>
    <HeroText {section} {site} />
    <PhotoFrame item={section} priority />
  </div>
  {#if items.length}
    <div class="container">
      <div class="grid cards v-hero-cards">{#each items as item, i (item.id ?? i)}<Card {item} {site} />{/each}</div>
    </div>
  {/if}
</div>
