<script lang="ts">
  /** Tabs: each item a panel. In the built HTML (before the page's script runs, or without it) every panel is shown, under its title; in the browser they become tabs. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { onMount } from 'svelte';
  import { shown, text } from '#lib/shared/content';
  import { Heading, Photo, Rich } from '../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
  const id = $props.id();
  let active = $state(0);
  let ready = $state(false);
  onMount(() => { ready = true; });
</script>

<div class="container">
  <Heading item={section} center />
  {#if items.length < 2}
    {#each items as item, i (item.id ?? i)}
      <div>
        {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
        <Rich html={item.fullDesc || item.shortDesc} />
        <Photo {item} class="section-image" />
      </div>
    {/each}
  {:else}
    <div class="tabs">
      {#if ready}
        <div class="tab-list" role="tablist">
          {#each items as item, i (i)}
            <button id={`${id}-tab-${i}`} type="button" role="tab" aria-controls={`${id}-panel-${i}`} aria-selected={active === i}
              onclick={() => (active = i)}>{text(item.title) || i + 1}</button>
          {/each}
        </div>
      {/if}
      {#each items as item, i (item.id ?? i)}
        <div id={`${id}-panel-${i}`} class="tab-panel" role={ready ? 'tabpanel' : undefined} aria-labelledby={ready ? `${id}-tab-${i}` : undefined}
          hidden={ready && active !== i}>
          {#if !ready && text(item.title)}<h3>{text(item.title)}</h3>{/if}
          <div>
            {#if text(item.subTitle)}<p class="eyebrow">{text(item.subTitle)}</p>{/if}
            <Rich html={item.fullDesc || item.shortDesc} />
            <Photo {item} class="section-image" />
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>
