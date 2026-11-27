<script lang="ts">
  /** portfolio_or_projects/rows: photo and text side by side, alternating; facts and buttons. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image, shown, text } from '#lib/shared/content';
  import { Buttons, Facts, Heading, Photo, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <Rich html={section.fullDesc} />
  <div class="v-project-rows">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <article class={['v-project', { 'v-project-solo': !image(item) }]}>
        <Photo {item} />
        <div>
          {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
          <h3>{text(item.title)}</h3>
          <Rich html={item.shortDesc || item.fullDesc} />
          <Facts groups={item.textGroups} />
          <Buttons groups={item.linkGroups} {site} class="small" />
        </div>
      </article>
    {/each}
  </div>
  <Facts groups={section.textGroups} />
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
