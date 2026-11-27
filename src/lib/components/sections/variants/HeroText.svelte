<script lang="ts">
  /** The hero's text block (the split and cards headers). */
  import type { Json, SiteView } from '#lib/shared/types';
  import { Buttons, Facts, Heading, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div>
  <Heading item={section} level={1} />
  <Rich html={section.fullDesc} />
  <Buttons groups={section.linkGroups} {site} />
  <Facts groups={section.textGroups} />
</div>
