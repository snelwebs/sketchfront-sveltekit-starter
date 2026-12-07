<script lang="ts">
  /**
   * logo_clouds_stats: the section photo, then the section's own figures (facts: value and label), logos (items with a
   * photo and no title) and figures (items with a title, e.g. "500+", and a label), in the content's order.
   */
  import { Heading, Photo, image, plain, shown, text, type Json, type SiteView } from '@sketchfront/sveltekit';
  let { section }: { section: Json; site: SiteView } = $props();
  const facts = $derived(Object.values((section.textGroups ?? {}) as Record<string, Json>).filter((row) => text(row?.value)));
  const items = $derived(shown(section.subMenu).map((item) => ({ title: text(item.title), photo: image(item), label: plain(item.subTitle || item.shortDesc) })));
</script>

<div class="container">
  <Heading item={section} center />
  <Photo item={section} class="studio-section-photo" />
  <div class="stats">
    {#each facts as row, i (`fact-${i}`)}
      <div class="stat">
        <strong>{text(row.value)}</strong>
        {#if text(row.title)}<span>{text(row.title)}</span>{/if}
      </div>
    {/each}
    {#each items as item, i (`item-${i}`)}
      {#if item.photo && !item.title}
        <img class="logo" src={item.photo} alt="" loading="lazy" />
      {:else}
        <div class="stat">
          <strong>{item.title}</strong>
          {#if item.label}<span>{item.label}</span>{/if}
        </div>
      {/if}
    {/each}
  </div>
</div>
