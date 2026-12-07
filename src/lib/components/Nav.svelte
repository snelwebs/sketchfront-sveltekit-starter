<script lang="ts">
  /**
   * The menu: the home page and the pages and collections shown in the menu, with their sub-pages or categories, and
   * the language links (to the same page in each language). On phones it opens with a button (a checkbox: no
   * JavaScript).
   */
  import type { Json, LanguageLink, SiteView } from '#lib/shared/types';
  import { pageHref, text } from '#lib/shared/content';
  import { template } from '#lib/templates/active';
  import AppearanceSelect from './AppearanceSelect.svelte';
  import { adaptiveNav } from '#lib/templates/adaptive-nav';

  let { site, current, languages }: { site: SiteView; current: string; languages: LanguageLink[] } = $props();
  const KIND: Record<string, string> = { page: 'page', 'sub-page': 'page', collection: 'collection', 'collection-category': 'category' };
  const addressOf = (item: Json): string | undefined => site.byId[`${KIND[item.type] ?? 'page'}-${item.id}`];
  const siteName = $derived(text(site.settings.siteName) || site.website);
  // The top level of navigation.json is flat (the home page and its children side by side); deeper levels are nested
  // in subMenu (a page's sub-pages, a collection's categories).
  const items = $derived((site.navigation ?? [])
    .filter((item) => item.showInNavigation === 'yes' && addressOf(item))
    .map((item) => ({
      title: text(item.title),
      address: addressOf(item)!,
      children: ((item.parentId !== null && Array.isArray(item.subMenu) ? item.subMenu : []) as Json[])
        .filter((child) => child.showInNavigation === 'yes' && addressOf(child))
        .map((child) => ({ title: text(child.title), address: addressOf(child)! })),
    })));
  // A template's adaptiveNav: the menu row only when it fits (measured in the browser, after hydration).
  let header: HTMLElement;
  $effect(() => (template.adaptiveNav ? adaptiveNav(header) : undefined));
</script>

<header class="site-header" bind:this={header}>
  <div class="container nav-bar">
    <a class="brand" href={pageHref(site.prefix || '/')}>
      {#if site.settings.siteLogo}<img src={site.settings.siteLogo} alt={siteName} height="40" />{:else}{siteName}{/if}
    </a>
    <input id="nav-toggle" type="checkbox" class="nav-toggle" aria-label="Menu" />
    <label for="nav-toggle" class="nav-burger" aria-hidden="true"><span></span><span></span><span></span></label>
    <nav class="nav" aria-label="Main">
      <ul>
        {#each items as item (item.address)}
          <li class={item.children.length ? 'has-children' : undefined}>
            <a href={pageHref(item.address)} aria-current={item.address === current ? 'page' : undefined}>{item.title}</a>
            {#if item.children.length}
              <ul>
                {#each item.children as child (child.address)}
                  <li><a href={pageHref(child.address)} aria-current={child.address === current ? 'page' : undefined}>{child.title}</a></li>
                {/each}
              </ul>
            {/if}
          </li>
        {/each}
      </ul>
      {#if languages.length > 1}
        <ul class="languages" aria-label="Language">
          {#each languages as language (language.code)}
            <li>
              <a href={language.href} hreflang={language.code} lang={language.code} aria-current={language.current ? 'true' : undefined} title={language.name}>
                {language.code.toUpperCase()}
              </a>
            </li>
          {/each}
        </ul>
      {/if}
      {#if template.appearanceControl}<AppearanceSelect />{/if}
    </nav>
  </div>
</header>
