<script lang="ts">
  /** Projects: a photo grid with captions. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Heading, Photo } from '../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <div class="grid gallery">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <figure class="gallery-item">
        <Photo {item} />
        <figcaption>
          {#if text(item.subTitle)}<span class="eyebrow">{text(item.subTitle)}</span>{/if}
          {#if text(item.title)}<strong>{text(item.title)}</strong>{/if}
          {#if plain(item.shortDesc || item.fullDesc)}<span class="caption-text">{plain(item.shortDesc || item.fullDesc)}</span>{/if}
        </figcaption>
      </figure>
    {/each}
  </div>
</div>
