<script lang="ts">
  /** A number badge (in place of an icon, which the starter does not draw). */
  let { n }: { n: number } = $props();
</script>

<span class="v-badge" aria-hidden="true">{n}</span>
