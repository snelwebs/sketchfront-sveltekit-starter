<script lang="ts">
  /** features_or_services/rows: one per row, a coloured panel (photo or number) beside the text. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image, plain, shown, text } from '#lib/shared/content';
  import { Badge, Buttons, Facts, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <Rich html={section.fullDesc} />
  <div class="v-rows">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <article class="v-row">
        <div class="v-row-panel">
          {#if image(item)}<img src={image(item)} alt="" loading="lazy" />{:else}<Badge n={i + 1} />{/if}
        </div>
        <div class="v-row-body">
          {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
          <h3>{text(item.title)}</h3>
          {#if plain(item.shortDesc || item.fullDesc)}<p>{plain(item.shortDesc || item.fullDesc)}</p>{/if}
          <Facts groups={item.textGroups} />
          <Buttons groups={item.linkGroups} {site} class="small" />
        </div>
      </article>
    {/each}
  </div>
  <Facts groups={section.textGroups} />
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
