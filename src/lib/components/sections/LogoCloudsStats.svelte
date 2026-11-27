<script lang="ts">
  /** Logos (items with a photo and no title), figures (items with a title, e.g. "500+", and a label), and the section's own figures in its text lists (facts: value and label). */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image, plain, shown, text } from '#lib/shared/content';
  import { Heading } from '../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
  const facts = $derived(Object.values((section.textGroups ?? {}) as Record<string, Json>).filter((row) => text(row?.value)));
  const items = $derived(shown(section.subMenu).map((item) => ({ title: text(item.title), photo: image(item), label: plain(item.subTitle || item.shortDesc) })));
</script>

<div class="container">
  <Heading item={section} center />
  <div class="stats">
    {#each facts as row, i (i)}
      <div class="stat">
        <strong>{text(row.value)}</strong>
        {#if text(row.title)}<span>{text(row.title)}</span>{/if}
      </div>
    {/each}
    {#each items as item, i (i)}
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
