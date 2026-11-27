<script lang="ts">
  import type { FooterData } from '#lib/shared/footer-data';
  let { footer, height }: { footer: FooterData; height: number } = $props();
</script>

<a class="brand" href={footer.home}>{#if footer.logo}<img src={footer.logo} alt={footer.name} {height} />{:else}{footer.title}{/if}</a>
