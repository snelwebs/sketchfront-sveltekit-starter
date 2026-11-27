<script lang="ts">
  /**
   * The footer. Its design follows the website's footer layout (settings.footer.layoutName): your own component for
   * that layout (BY_FOOTER_LAYOUT in footers/index.ts), else its design variant in sections/variants.json
   * (footers/<variant>), else the columns. Every design reads footerData(). Same choice as the other starters.
   */
  import type { Json, SiteView } from '#lib/shared/types';
  import { footerData } from '#lib/shared/footer-data';
  import { chooseFooter } from './footers';

  let { site }: { site: SiteView } = $props();
  const Design = $derived(chooseFooter(String(((site.settings.footer ?? {}) as Json).layoutName ?? '')));
  const footer = $derived(footerData(site));
</script>

<Design {footer} />
