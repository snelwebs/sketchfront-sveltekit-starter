<script lang="ts">
  /** testimonials_or_reviews/featured: the first quote large, the others beside it. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown } from '#lib/shared/content';
  import Quote from './Quote.svelte';
  import { Heading } from '../../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
</script>

<div class="container">
  <Heading item={section} center />
  <div class={['v-featured', { 'v-featured-solo': items.length === 1 }]}>
    {#each items as item, i (item.id ?? i)}<Quote {item} big={i === 0} />{/each}
  </div>
</div>
