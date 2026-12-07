<script lang="ts">
  /** how_does_works: the introduction and photo on one side, the numbered steps as ruled rows on the other. */
  import { Buttons, Heading, Photo, Rich, Steps, shown, type Json, type SiteView } from '@sketchfront/sveltekit';
  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container studio-practice">
  <div class="studio-practice-copy">
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    <Buttons groups={section.linkGroups} {site} />
    <Photo item={section} />
  </div>
  {#if shown(section.subMenu).length}<Steps {section} {site} />{/if}
</div>
