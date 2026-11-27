<script lang="ts">
  /**
   * The section's content its component does not show (its contract in contracts.json), below the component, in the
   * theme's style: subtitle, description, details, facts, links, items. So nothing the owner wrote goes missing,
   * whatever component a design uses. Photos are not repeated here.
   */
  import type { Json, SiteView } from '#lib/shared/types';
  import { has, plain, shown, text } from '#lib/shared/content';
  import { Buttons, Card, Facts, Rich } from '../parts';

  let { section, site, shows }: { section: Json; site: SiteView; shows: string[] } = $props();
  const fields = $derived(['subtitle', 'description', 'details', 'facts', 'items', 'links'].filter((field) => !shows.includes(field) && has(section, field)));
</script>

{#if fields.length}
  <div class="container section-extras">
    {#if fields.includes('subtitle')}<p class="eyebrow">{text(section.subTitle)}</p>{/if}
    {#if fields.includes('description')}<p class="lead">{plain(section.shortDesc)}</p>{/if}
    {#if fields.includes('details')}<Rich html={section.fullDesc} />{/if}
    {#if fields.includes('facts')}<Facts groups={section.textGroups} />{/if}
    {#if fields.includes('items')}<div class="grid cards">{#each shown(section.subMenu) as item, i (item.id ?? i)}<Card {item} {site} />{/each}</div>{/if}
    {#if fields.includes('links')}<Buttons groups={section.linkGroups} {site} />{/if}
  </div>
{/if}
