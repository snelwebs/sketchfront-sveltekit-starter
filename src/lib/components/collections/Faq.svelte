<script lang="ts">
  /** Questions that open to their answer. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { text } from '#lib/shared/content';
  import { Rich } from '../parts';
  let { entries }: { entries: Json[]; site?: SiteView; kind?: string } = $props();
</script>

<div class="accordion">
  {#each entries as entry (entry.id)}
    <details>
      <summary>{text(entry.title)}</summary>
      <Rich html={text(entry.fullDesc) ? entry.fullDesc : entry.shortDesc} />
    </details>
  {/each}
</div>
