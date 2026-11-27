<script lang="ts">
  /** faq/split: heading, text, facts, buttons and photo beside the questions. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown, text } from '#lib/shared/content';
  import { Buttons, Facts, Heading, PhotoFrame, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container v-split v-top">
  <div>
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    <Facts groups={section.textGroups} />
    <Buttons groups={section.linkGroups} {site} />
    <PhotoFrame item={section} />
  </div>
  <div class="accordion">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <details>
        <summary>{text(item.title)}</summary>
        {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
        <Rich html={item.fullDesc || item.shortDesc} />
      </details>
    {/each}
  </div>
</div>
