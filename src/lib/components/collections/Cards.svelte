<script lang="ts">
  /** Cards: photo, eyebrow, title, a line (blog, services, products, and the default). */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, text } from '#lib/shared/content';
  import { Photo } from '../parts';
  import { entryAddress } from './index';
  let { entries, site, kind }: { entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' } = $props();
</script>

<div class="grid cards">
  {#each entries as entry (entry.id)}
    <a class="card link-card" href={entryAddress(site, kind, entry)}>
      <Photo item={entry} />
      <div class="card-body">
        {#if text(entry.subTitle)}<p class="eyebrow">{text(entry.subTitle)}</p>{/if}
        <h3>{text(entry.title)}</h3>
        {#if plain(entry.shortDesc)}<p>{plain(entry.shortDesc, 180)}</p>{/if}
      </div>
    </a>
  {/each}
</div>
