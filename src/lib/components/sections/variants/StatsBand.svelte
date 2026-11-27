<script lang="ts">
  /** logo_clouds_stats/band: the figures (facts, and items with a title) in a coloured band; logos below. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image, plain, shown, text } from '#lib/shared/content';
  import { Buttons, Heading } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const band = $derived.by(() => {
    const figures: { value: string; label: string; photo?: string }[] = Object.values((section.textGroups ?? {}) as Record<string, Json>)
      .map((row) => ({ value: text(row?.value), label: text(row?.title) })).filter((f) => f.value);
    const logos: string[] = [];
    for (const item of shown(section.subMenu)) {
      const title = text(item.title);
      const photo = image(item);
      if (photo && !title) logos.push(photo);
      else figures.push({ value: title, label: plain(item.subTitle || item.shortDesc), photo });
    }
    return { figures, logos };
  });
</script>

<div class="container">
  <Heading item={section} center />
  {#if band.figures.length}
    <div class="v-stat-band">
      {#each band.figures as f, i (i)}
        <div class={['stat', { 'v-stat-words': f.value.length > 14 }]}>
          {#if f.photo}<img class="logo" src={f.photo} alt="" loading="lazy" />{/if}
          <strong>{f.value}</strong>
          {#if f.label}<span>{f.label}</span>{/if}
        </div>
      {/each}
    </div>
  {/if}
  {#if band.logos.length}<div class="stats v-logos">{#each band.logos as src, i (i)}<img class="logo" {src} alt="" loading="lazy" />{/each}</div>{/if}
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
