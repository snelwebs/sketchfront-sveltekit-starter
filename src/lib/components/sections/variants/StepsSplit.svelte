<script lang="ts">
  /** how_does_works/split: heading and photo on one side, the steps on the other. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image } from '#lib/shared/content';
  import Steps from './Steps.svelte';
  import { Buttons, Heading, PhotoFrame, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class={['container v-split', { 'v-split-solo': !image(section) }, 'v-top']}>
  <div>
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    <PhotoFrame item={section} />
    <Buttons groups={section.linkGroups} {site} />
  </div>
  <Steps {section} {site} />
</div>
