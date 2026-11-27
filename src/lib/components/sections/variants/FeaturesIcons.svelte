<script lang="ts">
  /** features_or_services/icons: open columns with a number badge; no cards. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Badge, Buttons, Facts, Heading, Photo, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <Rich html={section.fullDesc} />
  <div class="grid v-icons">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <div class="v-icon-item">
        <Badge n={i + 1} />
        <h3>{text(item.title)}</h3>
        {#if text(item.subTitle)}<p class="v-role">{text(item.subTitle)}</p>{/if}
        {#if plain(item.shortDesc || item.fullDesc)}<p>{plain(item.shortDesc || item.fullDesc)}</p>{/if}
        <Photo {item} class="v-icon-photo" />
        <Facts groups={item.textGroups} />
        <Buttons groups={item.linkGroups} {site} class="small center" />
      </div>
    {/each}
  </div>
  <Facts groups={section.textGroups} />
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
