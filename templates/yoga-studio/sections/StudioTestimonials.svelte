<script lang="ts">
  /** testimonials_or_reviews: a wide section photo, then the first quote large and the others beside it. */
  import { Heading, Photo, Quote, shown, type Json, type SiteView } from '@sketchfront/sveltekit';
  let { section }: { section: Json; site: SiteView } = $props();
</script>

<div class="container studio-testimonials">
  <Heading item={section} />
  <Photo item={section} class="studio-section-photo" />
  <div class="studio-testimonial-grid">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}<Quote {item} big={i === 0} />{/each}
  </div>
</div>
