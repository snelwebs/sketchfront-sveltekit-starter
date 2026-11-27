<script lang="ts">
  /**
   * The sections, with the page layout's section navigation when its contract has one (left, right, chapters): every
   * shown section with a title, linking to it. Without one (or with fewer than two to list), the sections alone.
   */
  import type { Json, SiteView } from '#lib/shared/types';
  import { text } from '#lib/shared/content';
  import Section from '../sections/Section.svelte';
  import { chooseSection } from '../sections/registry';

  let { sections, site, nav = undefined, label }: { sections: Json[]; site: SiteView; nav?: 'left' | 'right' | 'chapters'; label: string } = $props();
  const listed = $derived(nav ? sections.filter((section) => text(section.title) && chooseSection(section).show) : []);
</script>

{#if listed.length < 2}
  {#each sections as section (section.id)}<Section {section} {site} />{/each}
{:else}
  <div class={`v-with-nav v-with-nav-${nav}`}>
    <aside class="v-section-nav">
      <nav aria-label={label}>
        <ol>
          {#each listed as section, i (section.id)}
            <li>
              <a href={`#section-${section.id}`}>
                {#if nav === 'chapters'}<span class="v-chapter" aria-hidden="true">{i + 1}</span>{/if}
                <span>{text(section.title)}</span>
              </a>
            </li>
          {/each}
        </ol>
      </nav>
    </aside>
    <div class="v-with-nav-main">{#each sections as section (section.id)}<Section {section} {site} />{/each}</div>
  </div>
{/if}
