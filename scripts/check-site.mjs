#!/usr/bin/env node
/**
 * After `npm run build`: every web address in snapshot/routes.json has its page in dist/, no internal link points at a
 * page or file that is not there, and no content key (sfk_…) or secret setting is in the built site.
 *
 *   node scripts/check-site.mjs [--snapshot snapshot] [--out dist]
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((pairs, arg, i, all) => (arg.startsWith('--') ? [...pairs, [arg.slice(2), all[i + 1]]] : pairs), []));
const snapshot = path.resolve(ROOT, args.snapshot || process.env.SKETCHFRONT_SNAPSHOT || 'snapshot');
const site = path.resolve(ROOT, args.out || 'dist');

const routes = JSON.parse(await readFile(path.join(snapshot, 'routes.json'), 'utf8'));
const pageFile = (address) => path.join(site, ...address.split('/').filter(Boolean).map(decodeURIComponent), 'index.html');

const missing = [];
let count = 0;
for (const list of Object.values(routes)) {
  for (const address of Object.keys(list)) {
    count++;
    if (!existsSync(pageFile(address))) missing.push(address);
  }
}

const broken = new Map();
const secrets = new Set();
// A real key counts in every file. The names of secret settings count in scripts only: a text may mention them.
const KEY = /sfk_[0-9a-f]{48}/i;
const SETTING = /SKETCHFRONT_CONTENT_KEY|FORMS_RELAY_SECRET|X-Frontend-Key/i;
for (const file of await files(site)) {
  const text = await readFile(file, 'utf8');
  if (KEY.test(text) || (file.endsWith('.js') && SETTING.test(text))) secrets.add(path.relative(site, file));
  if (!file.endsWith('.html')) continue;
  for (const [, href] of text.matchAll(/href="(\/[^"#?]*)"/g)) {
    if (href.startsWith('//') || href.startsWith('/_astro/')) continue;
    const target = path.join(site, ...href.split('/').filter(Boolean).map(decodeURIComponent));
    if (!existsSync(target) && !existsSync(path.join(target, 'index.html'))) {
      broken.set(href, [...(broken.get(href) ?? []), path.relative(site, file)].slice(0, 3));
    }
  }
}

console.log(`${count} addresses, ${missing.length} without a page, ${broken.size} broken internal links, ${secrets.size} files with a secret`);
for (const address of missing) console.log(`  no page: ${address}`);
for (const [href, from] of broken) console.log(`  broken link: ${href} (in ${from.join(', ')})`);
for (const file of secrets) console.log(`  a key or secret in: ${file}`);
process.exit(missing.length || broken.size || secrets.size ? 1 : 0);

/** The built site's text files (pages, scripts, data). */
async function files(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const full = path.join(dir, name);
    if ((await stat(full)).isDirectory()) out.push(...(await files(full)));
    else if (/\.(html|js|json|txt|css|xml)$/.test(name)) out.push(full);
  }
  return out;
}
