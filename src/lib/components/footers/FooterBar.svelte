<script lang="ts">
  /** A bar without the footer text (FooterStyle3, FooterStyle6): name or logo and the menu's pages; copyright, legal pages, social links. */
  import type { FooterData } from '#lib/shared/footer-data';
  import Links from './Links.svelte';
  import Social from './Social.svelte';
  import Brand from './Brand.svelte';
  let { footer }: { footer: FooterData } = $props();
</script>

<footer class="site-footer v-footer-bar">
  <div class="container">
    {#if footer.pages.length}
      <div class="v-footer-row">
        <Brand {footer} height={36} />
        <Links links={footer.pages} class="v-footer-inline" />
      </div>
    {/if}
    <div class="v-footer-row footer-bottom">
      <p>{footer.copyright}</p>
      <Links links={footer.legal} class="v-footer-inline" />
      <Social {footer} class="social" />
    </div>
  </div>
</footer>
