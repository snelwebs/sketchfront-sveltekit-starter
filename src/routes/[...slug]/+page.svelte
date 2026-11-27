<script lang="ts">
  import SitePage from '#lib/components/SitePage.svelte';

  let { data } = $props();
</script>

<SitePage view={data.view} />
