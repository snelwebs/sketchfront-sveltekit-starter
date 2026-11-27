<script lang="ts">
  /** Numbered steps. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Buttons, Heading } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <ol class="steps">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <li>
        {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
        <h3>{text(item.title)}</h3>
        {#if plain(item.shortDesc)}<p>{plain(item.shortDesc)}</p>{/if}
      </li>
    {/each}
  </ol>
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
