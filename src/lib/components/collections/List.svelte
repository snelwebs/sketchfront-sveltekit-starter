<script lang="ts">
  /** A list with the key line of each (events, jobs, locations, docs). */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, text } from '#lib/shared/content';
  import { entryAddress } from './index';
  let { entries, site, kind }: { entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' } = $props();
</script>

<ul class="entry-list">
  {#each entries as entry (entry.id)}
    <li>
      <a href={entryAddress(site, kind, entry)}>
        <h3>{text(entry.title)}</h3>
        {#if text(entry.subTitle)}<p class="eyebrow">{text(entry.subTitle)}</p>{/if}
        {#if plain(entry.shortDesc)}<p>{plain(entry.shortDesc, 220)}</p>{/if}
      </a>
    </li>
  {/each}
</ul>
