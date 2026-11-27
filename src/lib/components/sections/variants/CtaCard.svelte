<script lang="ts">
  /** cta/card: a centred card, the photo below when there is one. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { Buttons, Heading, Photo, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <div class="v-cta-card">
    <Heading item={section} center />
    <Rich html={section.fullDesc} />
    <Buttons groups={section.linkGroups} {site} class="center" />
    <Photo item={section} class="v-cta-photo" />
  </div>
</div>
