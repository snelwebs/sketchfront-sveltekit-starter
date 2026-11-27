<script lang="ts">
  /**
   * A page: its sections in order. The page layout's contract (templateLayoutName in ./contracts.json "pages", else
   * "default") says how the page's own entries are shown (cards after the sections, or a list of their titles before
   * them; never left out) and whether its sub-pages are shown as cards. A page whose first section is not a header
   * gets a title banner (not the home page). docs/TEMPLATE_GUIDE.md, section 4.
   */
  import type { SiteView, View } from '#lib/shared/types';
  import { pageHref, plain, text } from '#lib/shared/content';
  import { Banner, Photo, Rich } from '../parts';
  import Entries from '../collections/Entries.svelte';
  import SectionsWithNav from './SectionsWithNav.svelte';
  import contracts from './contracts.json';

  type PageContract = { entries: 'cards' | 'list'; subPages: 'cards' | 'none'; sectionNav?: 'left' | 'right' | 'chapters' };
  const PAGES = contracts.pages as unknown as Record<string, PageContract>;

  let { page, site }: { page: NonNullable<View['page']>; site: SiteView } = $props();
  const data = $derived(page.data);
  const layout = $derived(String(data.templateLayoutName ?? ''));
  const contract = $derived(PAGES[layout] ?? PAGES.default!);
  const asCards = $derived(contract.entries === 'cards');
  const subPages = $derived(contract.subPages === 'cards' ? page.subPages : []);
</script>

<span hidden data-page-contract={layout || 'default'} data-entries={contract.entries} data-sub-pages={contract.subPages} data-section-nav={contract.sectionNav ?? 'none'}></span>
{#if !page.isHome && page.sections[0]?.subsectionType !== 'headers'}<Banner item={data} />{/if}
{#if page.entries.length && !asCards}
  <section class="section entry-nav-section">
    <div class="container">
      <nav class="entry-nav" aria-label={text(data.title)}>
        <ul>
          {#each page.entries as entry (entry.id)}<li><a href={pageHref(site.byId[`page-entry-${entry.id}`] ?? '')}>{text(entry.title)}</a></li>{/each}
        </ul>
      </nav>
    </div>
  </section>
{/if}
{#if text(data.fullDesc)}<section class="section"><div class="container narrow"><Rich html={data.fullDesc} /></div></section>{/if}
<SectionsWithNav sections={page.sections} {site} nav={contract.sectionNav} label={text(data.title) || text(site.settings.siteName)} />
{#if page.entries.length && asCards}<section class="section"><div class="container"><Entries entries={page.entries} {site} kind="page-entry" /></div></section>{/if}
{#if subPages.length}
  <section class="section">
    <div class="container">
      <div class="grid cards">
        {#each subPages as sub (sub.address)}
          <a class="card link-card" href={pageHref(sub.address)}>
            <Photo item={sub.data} />
            <div class="card-body">
              <h3>{text(sub.data.title)}</h3>
              {#if plain(sub.data.shortDesc)}<p>{plain(sub.data.shortDesc, 160)}</p>{/if}
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>
{/if}
