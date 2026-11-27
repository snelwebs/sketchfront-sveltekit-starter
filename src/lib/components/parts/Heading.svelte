<script lang="ts">
  /** A section's heading: eyebrow (subTitle), title, lead (shortDesc). Nothing when all three are empty. */
  import type { Json } from '#lib/shared/types';
  import { plain, text } from '#lib/shared/content';

  let { item, level = 2, center = false }: { item: Json; level?: 1 | 2; center?: boolean } = $props();
  const title = $derived(text(item.title));
  const sub = $derived(text(item.subTitle));
  const lead = $derived(plain(item.shortDesc));
</script>

{#if title || sub || lead}
  <header class={['section-head', { center }]}>
    {#if sub}<p class="eyebrow">{sub}</p>{/if}
    {#if title}<svelte:element this={level === 1 ? 'h1' : 'h2'}>{title}</svelte:element>{/if}
    {#if lead}<p class="lead">{lead}</p>{/if}
  </header>
{/if}
