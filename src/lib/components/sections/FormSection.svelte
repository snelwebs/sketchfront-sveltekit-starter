<script lang="ts">
  /** A form section: heading and text, the contact details, and the published form (formGroup). */
  import type { Json, SiteView } from '#lib/shared/types';
  import SectionForm from './SectionForm.svelte';
  import { Facts, Heading, Rich } from '../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container split">
  <div>
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    <Facts groups={section.textGroups} />
  </div>
  <div><SectionForm {section} {site} /></div>
</div>
