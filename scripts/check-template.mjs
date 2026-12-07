#!/usr/bin/env node
/**
 * `npm run check:template`: builds the starter with each template package and checks the package boundary
 * (docs/TEMPLATE_PACKAGES.md). Each build goes to .template-builds/<name>; dist/ ends with a default build. The selection
 * is passed with SKETCHFRONT_TEMPLATE_CONFIG (vite.config.ts reads it); sketchfront.template.json is not changed.
 *
 *   default              the starter's own components: no package markup, no appearance control
 *   every package        selected, its components used, the appearance control, route/link and content checks
 *   sparse               a package with sparse content: empty fields left out, a list section without items left out
 *   palette              sketchfront.template.json "theme": a colour and baseBackground override the CMS values
 *   invalid palette      a bad colour stops the build with a clear message
 *   missing contract     a package section without a contract stops the build
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const builds = path.join(root, '.template-builds');
const work = path.join(builds, 'fixtures');
const broken = path.join(root, 'templates', '.check-missing-contract');
rmSync(builds, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

function run(command, args, env = {}) {
  return spawnSync(command, args, { cwd: root, encoding: 'utf8', env: { ...process.env, ...env } });
}

/** npm run build with the given selection; returns the built home page, or the failure output when it must fail. */
function build(name, env, { succeeds = true, snapshot } = {}) {
  const result = run('npm', ['run', '-s', 'build'], { ...env, ...(snapshot ? { SKETCHFRONT_SNAPSHOT: snapshot } : {}) });
  const output = result.stdout + result.stderr;
  if (!succeeds) {
    assert.notEqual(result.status, 0, `${name}: the build should fail`);
    return output;
  }
  assert.equal(result.status, 0, `${name}: build failed\n${output}`);
  const out = path.join(builds, name);
  cpSync(path.join(root, 'dist'), out, { recursive: true });
  const snap = snapshot ? ['--snapshot', snapshot] : [];
  const site = run(process.execPath, ['scripts/check-site.mjs', '--out', out, ...snap]);
  assert.equal(site.status, 0, `${name}: check failed\n${site.stdout}${site.stderr}`);
  const content = run(process.execPath, ['scripts/check-content.mjs', '--out', out, ...snap]);
  assert.equal(content.status, 0, `${name}: check:content failed\n${content.stdout}${content.stderr}`);
  console.log(`  ${name}: ${content.stdout.split('\n')[0]}`);
  return readFileSync(path.join(out, 'index.html'), 'utf8');
}

const config = (name, value) => {
  const file = path.join(work, `${name}.json`);
  writeFileSync(file, JSON.stringify(value));
  return { SKETCHFRONT_TEMPLATE_CONFIG: file, SKETCHFRONT_TEMPLATE: '' };
};

const packages = readdirSync(path.join(root, 'templates'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && existsSync(path.join(root, 'templates', entry.name, 'template.ts')))
  .map((entry) => entry.name);

try {
  console.log('Template checks:');
  for (const name of packages) {
    const html = build(name, config(name, { template: `./templates/${name}` }));
    const manifest = JSON.parse(readFileSync(path.join(root, 'templates', name, 'package.json'), 'utf8'));
    const id = html.match(/<html[^>]*data-template="([^"]+)"/)?.[1];
    assert.ok(id && id !== 'default', `${name}: <html data-template> must name the package`);
    assert.match(html, new RegExp(`data-template="${id}:`), `${name}: the package's section components must be used`);
    assert.equal(manifest.sketchfront?.framework, 'sveltekit');
    const contracts = JSON.parse(readFileSync(path.join(root, 'templates', name, 'section-contracts.json'), 'utf8'));
    for (const [key, c] of Object.entries(contracts)) {
      if (key[0] === '$') continue;
      for (const field of ['section', 'items', 'requiresAny']) assert.ok(Array.isArray(c[field]), `${name}: contract "${key}" needs ${field}`);
    }
    if (/class="appearance-select"/.test(html)) assert.match(html, /data-site-background="(light|dark)"/, `${name}: the appearance control needs data-site-background`);
  }

  // Sparse content with the first package: a header without a photo, services without items, testimonials without
  // items (left out by requiresAny), and an unknown section type (the starter's generic template).
  if (packages.length) {
    const sparse = path.join(work, 'snapshot-sparse');
    cpSync(path.join(root, 'snapshot'), sparse, { recursive: true });
    const routes = JSON.parse(readFileSync(path.join(sparse, 'routes.json'), 'utf8'));
    const home = Object.values(routes).map((list) => list['/']).find(Boolean);
    const file = path.join(sparse, home.sections);
    const sections = JSON.parse(readFileSync(file, 'utf8'));
    sections.data = [
      { id: 'sparse-hero', subsectionType: 'headers', layoutName: 'HeaderStyle24', title: 'Sparse heading marker' },
      { id: 'sparse-services', subsectionType: 'features_or_services', title: 'Sparse services marker' },
      { id: 'sparse-reviews', subsectionType: 'testimonials_or_reviews', title: 'Hidden reviews marker', subMenu: [] },
      { id: 'sparse-other', subsectionType: 'unrecognized_type', title: 'Fallback marker' },
    ];
    writeFileSync(file, JSON.stringify(sections));
    const html = build(`${packages[0]}-sparse`, config('sparse', { template: `./templates/${packages[0]}` }), { snapshot: sparse });
    assert.match(html, /Sparse heading marker/);
    assert.doesNotMatch(html, /<img[^>]*fetchpriority/, 'a header without a photo draws no photo');
    assert.match(html, /data-hidden-section="sparse-reviews"/, 'testimonials without items are left out');
    // Visible markup only: the page's data for hydration is serialized into a <script>.
    assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ''), /Hidden reviews marker/);
    assert.match(html, /Fallback marker/);
  }

  // Local palette: one colour and the background replace the CMS values; the rest stay.
  const palette = build('palette', config('palette', { theme: { primary: '#315C4C', baseBackground: 'dark' } }));
  assert.match(palette, /--primary:\s*#315C4C/i);
  assert.match(palette, /<html[^>]*data-background="dark"/);
  const cms = JSON.parse(readFileSync(path.join(root, 'snapshot', 'en', 'settings.json'), 'utf8')).data.colorScheme;
  if (cms?.secondary) assert.match(palette, new RegExp(`--secondary:\\s*${cms.secondary}`, 'i'), 'omitted colours keep the CMS value');

  const invalid = build('invalid', config('invalid', { theme: { primary: 'green' } }), { succeeds: false });
  assert.match(invalid, /theme\.primary must name a supported color/);

  // A package section without a contract stops the build.
  if (packages.length) {
    cpSync(path.join(root, 'templates', packages[0]), broken, { recursive: true });
    const contracts = JSON.parse(readFileSync(path.join(broken, 'section-contracts.json'), 'utf8'));
    const removed = Object.keys(contracts).find((key) => key[0] !== '$');
    delete contracts[removed];
    writeFileSync(path.join(broken, 'section-contracts.json'), JSON.stringify(contracts));
    const output = build('missing-contract', config('broken', { template: './templates/.check-missing-contract' }), { succeeds: false });
    assert.match(output, new RegExp(`No contract for section "${removed}"`));
  }

  // Last: the default, so dist/ holds the starter's own build.
  const fallback = build('default', config('default', { template: 'default' }));
  assert.match(fallback, /<html[^>]*data-template="default"/);
  assert.doesNotMatch(fallback, /appearance-select|data-site-background/);
  console.log(`Template checks passed: ${packages.join(', ') || 'no packages'}; sparse content and fallback; palette override; invalid palette; missing contract; default.`);
} finally {
  rmSync(broken, { recursive: true, force: true });
  rmSync(work, { recursive: true, force: true });
}
