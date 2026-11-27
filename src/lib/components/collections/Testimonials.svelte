<script lang="ts">
  /** Quotes. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, text } from '#lib/shared/content';
  let { entries }: { entries: Json[]; site?: SiteView; kind?: string } = $props();
</script>

<div class="grid quotes">
  {#each entries as entry (entry.id)}
    <figure class="quote">
      <blockquote>{plain(entry.shortDesc || entry.fullDesc)}</blockquote>
      <figcaption>
        <strong>{text(entry.title)}</strong>
        {#if text(entry.subTitle)}<span>{text(entry.subTitle)}</span>{/if}
      </figcaption>
    </figure>
  {/each}
</div>
