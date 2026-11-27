<script lang="ts">
  /** how_does_works/timeline: one step per row with a number badge. */
  import type { Json, SiteView } from '#lib/shared/types';
  import Steps from './Steps.svelte';
  import { Buttons, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container narrow">
  <Heading item={section} center />
  <Rich html={section.fullDesc} />
  <Steps {section} {site} />
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
