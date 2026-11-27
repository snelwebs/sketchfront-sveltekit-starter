<script lang="ts">
  /** A photo grid with captions. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { text } from '#lib/shared/content';
  import { Photo } from '../parts';
  import { entryAddress } from './index';
  let { entries, site, kind }: { entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' } = $props();
</script>

<div class="grid gallery">
  {#each entries as entry (entry.id)}
    <a class="gallery-item" href={entryAddress(site, kind, entry)}>
      <Photo item={entry} />
      <span>{text(entry.title)}</span>
    </a>
  {/each}
</div>
