<script lang="ts">
  /** The owner's formatted text (descriptions), as the website shows it (made safe: safeHtml). */
  import { safeHtml } from '#lib/shared/content';

  let { html }: { html: unknown } = $props();
  const safe = $derived(safeHtml(html));
</script>

{#if safe}<div class="prose">{@html safe}</div>{/if}
