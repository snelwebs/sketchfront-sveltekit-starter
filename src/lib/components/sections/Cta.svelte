<script lang="ts">
  /** A coloured band with heading, text and buttons. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { Buttons, Heading, Rich } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <div class="cta-band">
    <Heading item={section} center />
    <Rich html={section.fullDesc} />
    <Buttons groups={section.linkGroups} {site} class="center" />
  </div>
</div>
