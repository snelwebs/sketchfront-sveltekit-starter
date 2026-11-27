/**
 * Every web address of the website, in every language (snapshot/routes.json): "/", "/about/", "/blog/my-post/",
 * "/nl/over-ons/". Each is prerendered once (dist/<address>/index.html) with its View (src/lib/server/view.ts).
 */
import { allAddresses, viewFor } from '#lib/server/view';

export function entries() {
  return allAddresses().map((address) => ({ slug: address.slice(1) }));
}

export function load({ params }) {
  // An address the website does not have is never prerendered (dist/404.html is); in `npm run dev` it shows the 404 text.
  return { view: viewFor(`/${params.slug ?? ''}`) };
}
