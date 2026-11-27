<script lang="ts">
  /** teams/cards: photo, name, role, a few words, their buttons. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { plain, shown, text } from '#lib/shared/content';
  import { Buttons, Facts, Heading, Photo } from '../../parts';

  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <div class="grid v-people">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <article class="v-person">
        <Photo {item} />
        <div class="v-person-body">
          <h3>{text(item.title)}</h3>
          {#if text(item.subTitle)}<p class="v-role">{text(item.subTitle)}</p>{/if}
          {#if plain(item.shortDesc || item.fullDesc)}<p>{plain(item.shortDesc || item.fullDesc)}</p>{/if}
          <Facts groups={item.textGroups} />
          <Buttons groups={item.linkGroups} {site} class="small" />
        </div>
      </article>
    {/each}
  </div>
  <Buttons groups={section.linkGroups} {site} class="center" />
</div>
