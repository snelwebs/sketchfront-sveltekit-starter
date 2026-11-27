<script lang="ts">
  /** cta/split: heading, text and buttons beside the photo (centred without one). */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image } from '#lib/shared/content';
  import { Buttons, Heading, PhotoFrame, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class={['container v-split', { 'v-split-solo': !image(section) }]}>
  <div>
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    <Buttons groups={section.linkGroups} {site} />
  </div>
  <PhotoFrame item={section} />
</div>
