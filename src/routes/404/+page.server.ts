/**
 * The 404 page, prerendered as dist/404.html (trailingSlash 'never' writes /404 as 404.html), with the website's menu and
 * footer, so any static host serves it for addresses the website does not have.
 */
import { viewFor } from '#lib/server/view';

export const trailingSlash = 'never';

export function load() {
  return { view: viewFor('/404.html') };
}
