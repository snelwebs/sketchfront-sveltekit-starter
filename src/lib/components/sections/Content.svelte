<script lang="ts">
  /** Text first: the full description, then items each with their own text, side by side. */
  import type { Json, SiteView } from '#lib/shared/types';
  import { shown, text } from '#lib/shared/content';
  import { Heading, Rich } from '../parts';

  let { section }: { section: Json; site?: SiteView } = $props();
  const items = $derived(shown(section.subMenu));
</script>

<div class="container narrow">
  <Heading item={section} />
  <Rich html={section.fullDesc} />
</div>
{#if items.length}
  <div class="container">
    <div class="grid columns">
      {#each items as item, i (item.id ?? i)}
        <div>
          {#if text(item.title)}<h3>{text(item.title)}</h3>{/if}
          <Rich html={item.fullDesc || item.shortDesc} />
        </div>
      {/each}
    </div>
  </div>
{/if}
