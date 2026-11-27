<script lang="ts">
  /** A photo from the content (nothing for none). */
  import type { Json } from '#lib/shared/types';
  import { image } from '#lib/shared/content';

  let { item, class: className = undefined, alt = '' }: { item: Json | null | undefined; class?: string; alt?: string } = $props();
  const src = $derived(image(item));
</script>

{#if src}<img class={className} {src} {alt} loading="lazy" />{/if}
