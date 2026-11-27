<script lang="ts">
  /** Contact band (FooterStyle4): on the dark brand colour, the subtitle as the headline (else the footer's title), the text and contact details; then pages, legal pages, social links. */
  import type { FooterData } from '#lib/shared/footer-data';
  import { Rich } from '../parts';
  import Links from './Links.svelte';
  import Social from './Social.svelte';
  import Contact from './Contact.svelte';
  let { footer }: { footer: FooterData } = $props();
</script>

<footer class="site-footer v-footer-contact">
  <div class="container">
    <div class="v-footer-contact-top">
      <div>
        <h2 class="v-footer-headline">{footer.subtitle || footer.title}</h2>
        {#if footer.text}<div class="v-footer-text"><Rich html={footer.text} /></div>{/if}
      </div>
      {#if footer.email || footer.phone || footer.address}<ul class="v-footer-contact-list"><Contact {footer} as="li" /></ul>{/if}
    </div>
    <div class="footer-grid">
      <div><Links links={footer.pages} /></div>
      <div><Links links={footer.legal} class="legal" /></div>
      <div><Social {footer} /></div>
    </div>
    <div class="footer-bottom"><p>{footer.copyright}</p></div>
  </div>
</footer>
