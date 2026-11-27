<script lang="ts">
  /** People: portrait, name, role, a line about them. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Heading, Photo } from '../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <div class="grid people">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <div class="person">
        <Photo {item} />
        <h3>{text(item.title)}</h3>
        {#if text(item.subTitle)}<p class="muted">{text(item.subTitle)}</p>{/if}
        {#if plain(item.shortDesc)}<p>{plain(item.shortDesc)}</p>{/if}
      </div>
    {/each}
  </div>
</div>
