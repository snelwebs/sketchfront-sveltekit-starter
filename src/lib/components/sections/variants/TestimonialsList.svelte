<script lang="ts">
  /** testimonials_or_reviews/list: one per row in a narrow column. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown } from '#lib/shared/content';
  import Quote from './Quote.svelte';
  import { Heading } from '../../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
</script>

<div class="container narrow">
  <Heading item={section} center />
  <div class="v-quote-list">{#each shown(section.subMenu) as item, i (item.id ?? i)}<Quote {item} />{/each}</div>
</div>
