<script lang="ts">
  /** about_or_contacts/story: text, facts as labelled pairs, items as a list; the photo beside. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { image, plain, shown, text } from '#lib/shared/content';
  import { Buttons, Heading, PhotoFrame, Rich } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
  const pairs = $derived(Object.values((section.textGroups ?? {}) as Record<string, Json>)
    .map((row) => ({ label: text(row?.title), value: text(row?.value) })).filter((row) => row.value));
  const items = $derived(shown(section.subMenu));
</script>

<div class={['container v-split', { 'v-split-solo': !image(section) }, 'v-top']}>
  <div>
    <Heading item={section} />
    <Rich html={section.fullDesc} />
    {#if pairs.length}
      <dl class="v-pairs">
        {#each pairs as pair, i (i)}<div>{#if pair.label}<dt>{pair.label}</dt>{/if}<dd>{pair.value}</dd></div>{/each}
      </dl>
    {/if}
    {#if items.length}
      <ul class="v-list">
        {#each items as item, i (item.id ?? i)}
          <li>
            {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
            <h3>{text(item.title)}</h3>
            {#if plain(item.shortDesc || item.fullDesc)}<p>{plain(item.shortDesc || item.fullDesc)}</p>{/if}
            <Buttons groups={item.linkGroups} {site} class="small" />
          </li>
        {/each}
      </ul>
    {/if}
    <Buttons groups={section.linkGroups} {site} />
  </div>
  <PhotoFrame item={section} />
</div>
