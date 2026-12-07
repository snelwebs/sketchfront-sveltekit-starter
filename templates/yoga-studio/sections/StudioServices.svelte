<script lang="ts">
  /**
   * features_or_services: an introduction (beside the section photo, or a decorative orbit without one), then one wide
   * row per service, its photo alternating sides.
   */
  import { Buttons, Facts, Heading, Photo, Rich, image, shown, text, type Json, type SiteView } from '@sketchfront/sveltekit';
  let { section, site }: { section: Json; site: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
</script>

<div class="container studio-services">
  <div class={['studio-section-intro', { 'studio-section-intro-photo': image(section) }]}>
    <div>
      <Heading item={section} />
      <Rich html={section.fullDesc} />
      <Facts groups={section.textGroups} />
      <Buttons groups={section.linkGroups} {site} />
    </div>
    <Photo item={section} />
    {#if !image(section)}
      <svg class="studio-service-orbit" viewBox="0 0 200 140" fill="none" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="70" rx="93" ry="33" transform="rotate(-27 100 70)" />
        <ellipse cx="100" cy="70" rx="73" ry="26" transform="rotate(-27 100 70)" />
        <ellipse cx="100" cy="70" rx="52" ry="19" transform="rotate(-27 100 70)" />
      </svg>
    {/if}
  </div>
  {#if items.length}
    <div class="studio-service-list">
      {#each items as item, i (item.id ?? i)}
        <article class={['studio-service', { 'studio-service-photo': image(item) }]}>
          <Photo {item} />
          <div class="studio-service-copy">
            {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
            {#if text(item.title)}<h3>{text(item.title)}</h3>{/if}
            <Rich html={item.shortDesc} />
            <Rich html={item.fullDesc} />
            <Facts groups={item.textGroups} />
            <Buttons groups={item.linkGroups} {site} class="small" />
          </div>
        </article>
      {/each}
    </div>
  {/if}
</div>
