<script lang="ts">
  /** Hero: photo behind, the main heading, buttons, facts. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image } from '#lib/shared/content';
  import { Buttons, Facts, Heading } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const photo = $derived(image(section));
  const style = $derived(photo ? `--hero-image: url("${photo.replace(/"/g, '%22')}")` : undefined);
</script>

<div class={['hero', { 'has-image': photo }]} {style}>
  <div class="container">
    <Heading item={section} level={1} />
    <Buttons groups={section.linkGroups} {site} />
  </div>
</div>
{#if section.textGroups}<div class="container hero-facts"><Facts groups={section.textGroups} /></div>{/if}
