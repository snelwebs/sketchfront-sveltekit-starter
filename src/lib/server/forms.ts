/**
 * Where the site's forms send their messages: the public Websites API endpoint forms/submit, naming the website, so
 * the messages arrive in its Sketchfront admin panel as from the website itself. Nothing secret: forms need no key.
 */
import type { Site } from './snapshot';
import { env } from './env';

export const DEFAULT_API = 'https://websites.sketchfront.io/api/websites/v1';

export function formSettings(site: Site): { api: string; website: string; locale: string } {
  const website = (env('SKETCHFRONT_SITE') || site.website || '')
    .trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '').toLowerCase();
  const api = (env('SKETCHFRONT_API') || DEFAULT_API).trim().replace(/\/+$/, '');
  return { api, website, locale: site.lang };
}
