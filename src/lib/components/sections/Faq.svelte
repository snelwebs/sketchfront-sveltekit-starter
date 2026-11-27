<script lang="ts">
  /** Questions (items) that open to their answer. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown, text } from '#lib/shared/content';
  import { Buttons, Heading, Rich } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container narrow">
  <Heading item={section} center />
  <div class="accordion">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <details>
        <summary>{text(item.title)}</summary>
        {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
        <Rich html={item.fullDesc || item.shortDesc} />
      </details>
    {/each}
  </div>
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
