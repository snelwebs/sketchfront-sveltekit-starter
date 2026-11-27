<script lang="ts">
  /** content/note: important information in a tinted box; items as short points. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Buttons, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
</script>

<div class="container narrow">
  <div class="v-note">
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    {#if items.length}
      <ul class="v-points">
        {#each items as item, i (item.id ?? i)}
          <li>{#if text(item.title)}<strong>{text(item.title)}</strong>{/if}{#if plain(item.shortDesc || item.fullDesc)} {plain(item.shortDesc || item.fullDesc)}{/if}</li>
        {/each}
      </ul>
    {/if}
    <Buttons groups={section.linkGroups} {site} />
  </div>
</div>
