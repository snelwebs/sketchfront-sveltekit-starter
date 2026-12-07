<script lang="ts">
  /** headers: the main heading beside an arched photo, the formatted text and buttons; the facts in a row below. */
  import { Buttons, Facts, Heading, Rich, has, image, type Json, type SiteView } from '@sketchfront/sveltekit';
  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="studio-hero">
  <div class={['container studio-hero-grid', { 'studio-hero-with-photo': image(section) }]}>
    <div class="studio-hero-copy">
      <Heading item={section} level={1} />
      <Rich html={section.fullDesc} />
      <Buttons groups={section.linkGroups} {site} />
    </div>
    {#if image(section)}
      <div class="studio-hero-photo"><img src={image(section)} alt="" fetchpriority="high" /></div>
    {/if}
  </div>
  {#if has(section, 'facts')}<div class="container studio-hero-facts"><Facts groups={section.textGroups} /></div>{/if}
</div>
