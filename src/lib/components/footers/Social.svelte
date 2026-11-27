<script lang="ts">
  import type { FooterData } from '#lib/shared/footer-data';
  let { footer, class: className = undefined }: { footer: FooterData; class?: string } = $props();
</script>

{#if footer.social.length}<ul class={className}>{#each footer.social as s (s.url)}<li><a href={s.url} rel="noopener">{s.name}</a></li>{/each}</ul>{/if}
