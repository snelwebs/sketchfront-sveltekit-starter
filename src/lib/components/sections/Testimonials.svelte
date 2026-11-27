<script lang="ts">
  /** Quotes: what people say, who they are. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Heading } from '../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <div class="grid quotes">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <figure class="quote">
        <blockquote>{plain(item.shortDesc || item.fullDesc)}</blockquote>
        <figcaption>
          <strong>{text(item.title)}</strong>
          {#if text(item.subTitle)}<span>{text(item.subTitle)}</span>{/if}
        </figcaption>
      </figure>
    {/each}
  </div>
</div>
