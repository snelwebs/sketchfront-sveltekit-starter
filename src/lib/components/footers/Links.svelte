<script lang="ts">
  import type { Link } from '#lib/shared/footer-data';
  let { links, class: className = undefined }: { links: Link[]; class?: string } = $props();
</script>

{#if links.length}<ul class={className}>{#each links as link (link.address)}<li><a href={link.address}>{link.title}</a></li>{/each}</ul>{/if}
