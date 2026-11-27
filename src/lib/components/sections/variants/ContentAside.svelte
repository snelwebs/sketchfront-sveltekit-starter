<script lang="ts">
  /** content/aside: heading and lead beside (kept in view), the full text and items on the other side. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown, text } from '#lib/shared/content';
  import { Buttons, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container v-aside">
  <div class="v-aside-head">
    <Heading item={section} />
    <Buttons groups={section.linkGroups} {site} />
  </div>
  <div>
    <Rich html={section.fullDesc} />
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <div class="v-aside-item">
        {#if text(item.title)}<h3>{text(item.title)}</h3>{/if}
        <Rich html={item.fullDesc || item.shortDesc} />
      </div>
    {/each}
  </div>
</div>
