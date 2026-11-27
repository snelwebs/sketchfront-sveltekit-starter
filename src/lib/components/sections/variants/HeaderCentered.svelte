<script lang="ts">
  /** headers/centered: a large centred heading on a soft background; no photo. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { Buttons, Facts, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="v-hero-soft v-hero-centered">
  <div class="container narrow center">
    <Heading item={section} level={1} center />
    <Rich html={section.fullDesc} />
    <Buttons groups={section.linkGroups} {site} class="center" />
    <Facts groups={section.textGroups} />
  </div>
</div>
