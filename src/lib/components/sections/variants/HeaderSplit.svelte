<script lang="ts">
  /** headers/split: the main heading, text and buttons beside the photo; facts below. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image } from '#lib/shared/content';
  import HeroText from './HeroText.svelte';
  import { PhotoFrame } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="v-hero-soft">
  <div class={['container v-split', { 'v-split-solo v-center': !image(section) }]}>
    <HeroText {section} {site} />
    <PhotoFrame item={section} priority />
  </div>
</div>
