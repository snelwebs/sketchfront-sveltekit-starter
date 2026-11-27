<script lang="ts">
  /** People: portrait, name, role. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { text } from '#lib/shared/content';
  import { Photo } from '../parts';
  import { entryAddress } from './index';
  let { entries, site, kind }: { entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' } = $props();
</script>

<div class="grid people">
  {#each entries as entry (entry.id)}
    <a class="person" href={entryAddress(site, kind, entry)}>
      <Photo item={entry} />
      <h3>{text(entry.title)}</h3>
      {#if text(entry.subTitle)}<p class="muted">{text(entry.subTitle)}</p>{/if}
    </a>
  {/each}
</div>
