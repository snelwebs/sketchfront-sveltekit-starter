<script lang="ts">
  /** The default: title and text; contact details and social links; legal pages (FooterStyle1, FooterStyle5). */
  import type { FooterData } from '#lib/shared/footer-data';
  import { Rich } from '../parts';
  import Links from './Links.svelte';
  import Social from './Social.svelte';
  import Contact from './Contact.svelte';
  let { footer }: { footer: FooterData } = $props();
</script>

<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <p class="footer-title">{footer.title}</p>
      <Rich html={footer.text} />
    </div>
    <div>
      <Contact {footer} />
      <Social {footer} class="social" />
    </div>
    <div><Links links={footer.legal} class="legal" /></div>
  </div>
  <div class="container footer-bottom"><p>{footer.copyright}</p></div>
</footer>
