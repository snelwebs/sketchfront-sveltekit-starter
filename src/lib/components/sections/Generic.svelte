<script lang="ts">
  /** Any other section type: heading, text, photo, items as cards, facts, buttons. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown } from '#lib/shared/content';
  import { Buttons, Card, Facts, Heading, Photo, Rich } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
</script>

<div class="container">
  <Heading item={section} center />
  <Rich html={section.fullDesc} />
  <Photo item={section} class="section-image" />
  {#if items.length}<div class="grid cards">{#each items as item, i (item.id ?? i)}<Card {item} {site} />{/each}</div>{/if}
  <Facts groups={section.textGroups} />
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
