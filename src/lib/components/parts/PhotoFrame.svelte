<script lang="ts">
  /** A photo in the design variants' frame (rounded, with a soft accent shape behind it). */
  import type { Json } from '#lib/shared/types';
  import { image } from '#lib/shared/content';

  let { item, priority = false }: { item: Json; priority?: boolean } = $props();
  const src = $derived(image(item));
</script>

{#if src}
  <div class="v-photo-frame">
    <img {src} alt="" loading={priority ? 'eager' : 'lazy'} fetchpriority={priority ? 'high' : undefined} />
  </div>
{/if}
