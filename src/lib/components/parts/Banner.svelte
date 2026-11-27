<script lang="ts">
  /** The title banner of a page, collection or category that does not start with a header section. */
  import type { Json } from '#lib/shared/types';
  import { image, plain, text } from '#lib/shared/content';

  let { item }: { item: Json } = $props();
  const photo = $derived(image(item));
  const style = $derived(photo ? `--banner-image: url("${photo.replace(/"/g, '%22')}")` : undefined);
</script>

<section class={['banner', { 'has-image': photo }]} {style}>
  <div class="container">
    {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
    <h1>{text(item.title)}</h1>
    {#if plain(item.shortDesc)}<p class="lead">{plain(item.shortDesc)}</p>{/if}
  </div>
</section>
