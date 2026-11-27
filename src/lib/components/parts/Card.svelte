<script lang="ts">
  /** An item of a section as a card: photo, eyebrow, title, text, facts, its buttons. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, text } from '#lib/shared/content';
  import Photo from './Photo.svelte';
  import Facts from './Facts.svelte';
  import Buttons from './Buttons.svelte';

  let { item, site }: { item: Json; site: SiteView } = $props();
</script>

<div class="card">
  <Photo {item} />
  <div class="card-body">
    {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
    {#if text(item.title)}<h3>{text(item.title)}</h3>{/if}
    {#if plain(item.shortDesc)}<p>{plain(item.shortDesc)}</p>{/if}
    <Facts groups={item.textGroups} />
    <Buttons groups={item.linkGroups} {site} class="small" />
  </div>
</div>
