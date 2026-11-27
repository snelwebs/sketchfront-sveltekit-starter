<script lang="ts">
  /** Centred (FooterStyle2): name or logo, the footer text, the menu's pages, social links; legal pages and copyright below. */
  import type { FooterData } from '#lib/shared/footer-data';
  import { Rich } from '../parts';
  import Links from './Links.svelte';
  import Social from './Social.svelte';
  import Brand from './Brand.svelte';
  let { footer }: { footer: FooterData } = $props();
</script>

<footer class="site-footer v-footer-centered">
  <div class="container">
    <Brand {footer} height={40} />
    {#if footer.text}<div class="v-footer-text"><Rich html={footer.text} /></div>{/if}
    <Links links={footer.pages} class="v-footer-inline" />
    <Social {footer} class="social" />
    <div class="footer-bottom">
      <Links links={footer.legal} class="v-footer-inline" />
      <p>{footer.copyright}</p>
    </div>
  </div>
</footer>
