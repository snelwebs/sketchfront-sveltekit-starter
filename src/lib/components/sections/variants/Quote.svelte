<script lang="ts">
  /** One testimonial: the quote, the person's photo, name and role. */
  import type { Json } from '#lib/shared/types';
  import { plain, text } from '#lib/shared/content';
  import { Photo } from '../../parts';

  let { item, big = false }: { item: Json; big?: boolean } = $props();
</script>

<figure class={['quote', { 'v-quote-big': big }]}>
  <blockquote>{plain(item.shortDesc || item.fullDesc)}</blockquote>
  <figcaption class="v-quote-by">
    <Photo {item} />
    <div>
      <strong>{text(item.title)}</strong>
      {#if text(item.subTitle)}<span>{text(item.subTitle)}</span>{/if}
    </div>
  </figcaption>
</figure>
