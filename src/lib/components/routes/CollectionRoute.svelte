<script lang="ts">
  /**
   * A collection or one of its categories: banner, text, the categories, then its entries in the collection's design
   * family (components/collections).
   */
  import type { Json, SiteView, View } from '#lib/shared/types';
  import { pageHref, text } from '#lib/shared/content';
  import { Banner, Rich } from '../parts';
  import Entries from '../collections/Entries.svelte';
  import { familyContract, familyOf } from '../collections';

  let { collection, site, address }: { collection: NonNullable<View['collection']>; site: SiteView; address: string } = $props();
  const data = $derived(collection.data);
  const root = $derived(collection.root);
  const family = $derived(familyOf(root.templateLayoutName || data.rootModule?.templateLayoutName));
  const rootAddress = $derived(site.byId[`collection-${root.id}`]);
  const categories = $derived(((Array.isArray(root.subCategories) ? root.subCategories : []) as Json[])
    .map((category) => ({ title: text(category.title), target: site.byId[`category-${category.id}`] ?? '' }))
    .filter((category) => category.target));
</script>

<Banner item={data} />
<section class={`section collection collection-${family || 'default'}`} data-opens={familyContract(family).opens}>
  <div class="container">
    <Rich html={data.fullDesc} />
    {#if categories.length}
      <nav class="chips" aria-label="Categories">
        {#if rootAddress}<a href={pageHref(rootAddress)} aria-current={rootAddress === address ? 'page' : undefined}>{text(root.title)}</a>{/if}
        {#each categories as category (category.target)}
          <a href={pageHref(category.target)} aria-current={category.target === address ? 'page' : undefined}>{category.title}</a>
        {/each}
      </nav>
    {/if}
    {#if collection.entries.length}<Entries entries={collection.entries} {site} kind="entry" {family} />{/if}
  </div>
</section>
