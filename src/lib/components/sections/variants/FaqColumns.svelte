<script lang="ts">
  /** faq/columns: questions with their answers in a grid. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown, text } from '#lib/shared/content';
  import { Buttons, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <div class="grid v-faq-grid">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <div class="v-faq-card">
        {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
        <h3>{text(item.title)}</h3>
        <Rich html={item.fullDesc || item.shortDesc} />
      </div>
    {/each}
  </div>
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
