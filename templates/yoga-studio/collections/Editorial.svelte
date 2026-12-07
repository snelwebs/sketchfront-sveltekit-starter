<script lang="ts">
  /**
   * The editorial collection index (blog, services): every entry in the collection's order, linking to its page. The
   * first card is wide; each shows its photo, category, subtitle, title and a line.
   */
  import { Photo, entryAddress, image, plain, text, type Json, type SiteView } from '@sketchfront/sveltekit';
  let { entries, site, kind }: { entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' } = $props();
</script>

<div class="studio-editorial">
  {#each entries as entry (entry.id)}
    <a class={['studio-editorial-card', { 'studio-editorial-photo': image(entry) }]} href={entryAddress(site, kind, entry)}>
      <Photo item={entry} />
      <div class="studio-editorial-copy">
        {#if text(entry.catTitle)}<p class="eyebrow">{text(entry.catTitle)}</p>{/if}
        {#if text(entry.subTitle)}<p class="studio-editorial-subtitle">{text(entry.subTitle)}</p>{/if}
        <h2>{text(entry.title)}</h2>
        {#if plain(entry.shortDesc)}<p>{plain(entry.shortDesc, 180)}</p>{/if}
        <span class="studio-arrow" aria-hidden="true">↗</span>
      </div>
    </a>
  {/each}
</div>
