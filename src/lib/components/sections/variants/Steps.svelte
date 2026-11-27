<script lang="ts">
  /** The steps one per row (timeline and split): number, eyebrow, title, text, photo, buttons. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Badge, Buttons, Photo } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<ol class="v-steps">
  {#each shown(section.subMenu) as item, i (item.id ?? i)}
    <li>
      <Badge n={i + 1} />
      <div>
        {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
        <h3>{text(item.title)}</h3>
        {#if plain(item.shortDesc || item.fullDesc)}<p>{plain(item.shortDesc || item.fullDesc)}</p>{/if}
        <Photo {item} class="v-step-photo" />
        <Buttons groups={item.linkGroups} {site} class="small" />
      </div>
    </li>
  {/each}
</ol>
