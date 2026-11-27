<script lang="ts">
  /** form/centered: the form under the heading and text; contact details below. */
  import type { Json, SiteView } from '#lib/shared/types';
  import SectionForm from '../SectionForm.svelte';
  import { Facts, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container narrow">
  <Heading item={section} center />
  <Rich html={section.fullDesc} />
  <SectionForm {section} {site} />
  <Facts groups={section.textGroups} />
</div>
