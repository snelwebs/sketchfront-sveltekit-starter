<script lang="ts">
  /** Buttons (linkGroups), in their order: the first is the main one. `class` is added to "buttons". */
  import type { Json, SiteView } from '#lib/shared/types';
  import { href, isExternal, text } from '#lib/shared/content';

  let { groups, site, class: extra = '' }: { groups: unknown; site: SiteView; class?: string } = $props();
  const links = $derived(Object.values((groups ?? {}) as Record<string, Json>)
    .map((link) => ({ title: text(link?.linkTitle), url: String(link?.linkUrl ?? '').trim() }))
    .filter((link) => link.title && link.url)
    .map((link) => ({ ...link, target: href(link.url, site.prefix) })));
</script>

{#if links.length}
  <div class={`buttons ${extra}`.trim()}>
    {#each links as link, i (i)}
      <a class={['btn', i === 0 ? 'btn-primary' : 'btn-secondary']} href={link.target} rel={isExternal(link.target) ? 'noopener' : undefined}>{link.title}</a>
    {/each}
  </div>
{/if}
