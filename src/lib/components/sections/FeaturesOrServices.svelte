<script lang="ts">
  /** A grid of cards: features, services. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown } from '#lib/shared/content';
  import { Buttons, Card, Heading, Rich } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <Rich html={section.fullDesc} />
  <div class="grid cards">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}<Card {item} {site} />{/each}
  </div>
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
