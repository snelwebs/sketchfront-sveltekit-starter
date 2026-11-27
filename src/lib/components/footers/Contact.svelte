<script lang="ts">
  import type { FooterData } from '#lib/shared/footer-data';
  import { tel } from '#lib/shared/content';
  let { footer, as = 'p' }: { footer: FooterData; as?: 'p' | 'li' } = $props();
</script>

{#if footer.email}<svelte:element this={as}><a href={`mailto:${footer.email}`}>{footer.email}</a></svelte:element>{/if}
{#if footer.phone}<svelte:element this={as}><a href={`tel:${tel(footer.phone)}`}>{footer.phone}</a></svelte:element>{/if}
{#if footer.address}<svelte:element this={as}>{footer.address}</svelte:element>{/if}
