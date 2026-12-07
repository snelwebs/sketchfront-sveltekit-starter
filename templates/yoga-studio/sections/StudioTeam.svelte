<script lang="ts">
  /** teams: the section photo, then a card per person: portrait, name, role, a few words, facts, buttons. */
  import { Buttons, Facts, Heading, Photo, plain, shown, text, type Json, type SiteView } from '@sketchfront/sveltekit';
  let { section, site }: { section: Json; site: SiteView } = $props();
</script>

<div class="container">
  <Heading item={section} center />
  <Photo item={section} class="studio-section-photo" />
  <div class="grid v-people">
    {#each shown(section.subMenu) as item, i (item.id ?? i)}
      <article class="v-person">
        <Photo {item} />
        <div class="v-person-body">
          {#if text(item.title)}<h3>{text(item.title)}</h3>{/if}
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
