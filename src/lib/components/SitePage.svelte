<script lang="ts">
  /**
   * A whole page from its View: the <head>, menu, the route (page, collection or category, entry) or the 404 text,
   * footer, and the trial badge. Used by routes/[...slug] and routes/404.
   */
  import type { View } from '#lib/shared/types';
  import { pageHref } from '#lib/shared/content';
  import { fontUrls, themeCss } from '#lib/shared/theme';
  import Nav from './Nav.svelte';
  import Footer from './Footer.svelte';
  import PageRoute from './routes/PageRoute.svelte';
  import CollectionRoute from './routes/CollectionRoute.svelte';
  import EntryRoute from './routes/EntryRoute.svelte';
  import { setForms } from './sections/forms-context';

  let { view }: { view: View } = $props();
  // Getters: after an in-app navigation the same component shows another page, with its own forms.
  setForms({ get forms() { return view.forms; }, get target() { return view.formTarget; } });
  const meta = $derived(view.meta);
  const settings = $derived(view.site.settings);
  const fonts = $derived(fontUrls(settings));
  const themeStyle = $derived(`<style>${themeCss(settings)}</style>`);
  // <html lang> and the colour scheme are set while prerendering (hooks.server.ts); after an in-app navigation, here.
  $effect(() => {
    document.documentElement.lang = view.site.lang;
    document.documentElement.dataset.background = settings.colorScheme?.baseBackground === 'dark' ? 'dark' : 'light';
  });
</script>

<svelte:head>
  <title>{view.hasContent ? meta.title : 'No content yet'}</title>
  {#if meta.description}<meta name="description" content={meta.description} />{/if}
  {#if meta.noindex || !view.hasContent}<meta name="robots" content="noindex, nofollow" />{/if}
  {#if meta.canonical}<link rel="canonical" href={meta.canonical} />{/if}
  {#each meta.alternates as alternate (alternate.lang)}<link rel="alternate" hreflang={alternate.lang} href={alternate.href} />{/each}
  {#if meta.favicon}<link rel="icon" href={meta.favicon} />{/if}
  {#if fonts.length}<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />{/if}
  {#each fonts as url (url)}<link rel="stylesheet" href={url} />{/each}
  {@html themeStyle}
</svelte:head>

{#if !view.hasContent}
  <main class="container notice">
    <h1>No content yet</h1>
    <p>Run <code>npm run fetch</code> (with <code>SKETCHFRONT_SITE</code> set), or copy the <code>api/</code> folder of the website download to <code>snapshot/</code>. Then build again.</p>
  </main>
{:else}
  {#if view.found}<a class="skip" href="#main">Skip to content</a>{/if}
  <Nav site={view.site} current={view.found ? view.address : ''} languages={view.languages} />
  {#if view.found}
    <main id="main">
      {#if view.page}<PageRoute page={view.page} site={view.site} />
      {:else if view.collection}<CollectionRoute collection={view.collection} site={view.site} address={view.address} />
      {:else if view.entry}<EntryRoute entry={view.entry} site={view.site} />{/if}
    </main>
  {:else}
    <main id="main" class="section">
      <div class="container narrow center">
        <p class="eyebrow">404</p>
        <h1>This page does not exist</h1>
        <p class="lead">It may have moved, or the address has a typo.</p>
        <div class="buttons center"><a class="btn btn-primary" href={pageHref('/')}>Home</a></div>
      </div>
    </main>
  {/if}
  <Footer site={view.site} />
{/if}
<!-- The owner is on the free trial: "Built with Sketchfront" (settings.showBadge; goes at the next build after they choose a plan). -->
{#if settings.showBadge}<a class="sf-badge" href="https://sketchfront.io/?ref=badge" rel="noopener">Built with Sketchfront</a>{/if}
