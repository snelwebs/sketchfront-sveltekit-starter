<script lang="ts">
  /** An entry of a collection or of a page: a way back, photo, title, its facts (custom fields), text, buttons. */
  import type { Json, SiteView, View } from '#lib/shared/types';
  import { pageHref, text } from '#lib/shared/content';
  import { Buttons, Facts, Photo, Rich } from '../parts';

  let { entry, site }: { entry: NonNullable<View['entry']>; site: SiteView } = $props();
  const data = $derived(entry.data);
  const facts = $derived(((Array.isArray(data.customFields) ? data.customFields : []) as Json[])
    .filter((field) => field && field.value !== null && field.value !== undefined && String(field.value) !== ''));
</script>

<article class="section entry">
  <div class="container narrow">
    {#if entry.back && entry.backTitle}<p><a class="back" href={pageHref(entry.back)}>← {entry.backTitle}</a></p>{/if}
    {#if text(data.subTitle)}<p class="eyebrow">{text(data.subTitle)}</p>{/if}
    <h1>{text(data.title)}</h1>
    <Photo item={data} class="entry-image" alt={text(data.title)} />
    {#if facts.length}
      <dl class="facts">
        {#each facts as field, i (field.name ?? i)}
          <div><dt>{text(field.label)}</dt><dd>{Array.isArray(field.value) ? field.value.join(', ') : text(field.value)}</dd></div>
        {/each}
      </dl>
    {/if}
    <Rich html={text(data.fullDesc) ? data.fullDesc : data.shortDesc} />
    <Facts groups={data.textGroups} />
    <Buttons groups={data.linkGroups} {site} />
  </div>
</article>
