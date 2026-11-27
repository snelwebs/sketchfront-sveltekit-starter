<script lang="ts">
  /** form/photo: heading, text, contact details and photo beside the form. */
  import type { Json, SiteView } from '#lib/shared/types';
  import SectionForm from '../SectionForm.svelte';
  import { Facts, Heading, PhotoFrame, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container v-split v-top">
  <div>
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    <Facts groups={section.textGroups} />
    <PhotoFrame item={section} />
  </div>
  <div><SectionForm {section} {site} /></div>
</div>
