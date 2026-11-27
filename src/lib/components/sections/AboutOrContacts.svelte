<script lang="ts">
  /** Text and photo side by side, contact details and buttons; items as cards below. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image, shown } from '#lib/shared/content';
  import { Buttons, Card, Facts, Heading, Photo, Rich } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
</script>

<div class={['container split', { 'no-image': !image(section) }]}>
  <div>
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    <Facts groups={section.textGroups} />
    <Buttons groups={section.linkGroups} {site} />
  </div>
  <Photo item={section} class="section-image" />
</div>
{#if items.length}
  <div class="container"><div class="grid cards">{#each items as item, i (item.id ?? i)}<Card {item} {site} />{/each}</div></div>
{/if}
