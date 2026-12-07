/**
 * The selected template package (docs/TEMPLATE_PACKAGES.md). Same selection file and rules as the Next.js, Astro and
 * Angular starters: SKETCHFRONT_TEMPLATE, else "template" in sketchfront.template.json, else "default" (the starter's
 * own components); an optional "theme" object overrides single CMS palette values. vite.config.ts points the aliases
 * @sketchfront/template and @sketchfront/template/styles.css at the selection.
 */
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);

// SKETCHFRONT_TEMPLATE_CONFIG: another selection file (used by npm run check:template).
export const templateConfigPath = path.resolve(root, process.env.SKETCHFRONT_TEMPLATE_CONFIG || 'sketchfront.template.json');

/** A template package: a project directory or an installed package with Sketchfront SvelteKit template API 1.
 * @param {string} selection a path (./templates/<name>) or a package name
 */
export function readTemplate(selection) {
  const manifestPath = selection.startsWith('.') || path.isAbsolute(selection)
    ? path.resolve(root, selection, 'package.json')
    : require.resolve(selection + '/package.json', { paths: [root] });
  if (!existsSync(manifestPath)) throw new Error(`Template "${selection}": no package.json in ${path.dirname(manifestPath)}.`);
  const folder = path.dirname(manifestPath);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (manifest.sketchfront?.framework !== 'sveltekit' || manifest.sketchfront.templateApi !== 1) {
    throw new Error(`Template "${selection}" must declare Sketchfront SvelteKit template API 1 in package.json ("sketchfront": { "framework": "sveltekit", "templateApi": 1 }).`);
  }
  for (const file of ['template.ts', 'styles.css', 'section-contracts.json']) {
    if (!existsSync(path.join(folder, file))) throw new Error(`Template "${selection}" is missing ${file}.`);
  }
  return { folder, manifest, installed: folder.split(path.sep).includes('node_modules') };
}

function readConfig() {
  try {
    return JSON.parse(readFileSync(templateConfigPath, 'utf8'));
  } catch (caught) {
    const error = /** @type {NodeJS.ErrnoException} */ (caught);
    if (error.code === 'ENOENT') return {};
    throw new Error(`sketchfront.template.json: ${error.message}`);
  }
}

const colorKeys = new Set(['primary', 'secondary', 'accent', 'neutralGray', 'success', 'warning', 'error']);
const hexColor = /^#(?:[\da-f]{3}|[\da-f]{6})$/i;

/** Palette values supplied locally. Missing keys retain the website's CMS values. */
export function templateTheme() {
  const { theme = {} } = readConfig();
  if (!theme || typeof theme !== 'object' || Array.isArray(theme)) {
    throw new Error('sketchfront.template.json: "theme" must be an object.');
  }
  for (const [key, value] of Object.entries(theme)) {
    if (key === 'baseBackground') {
      if (value !== 'light' && value !== 'dark') {
        throw new Error('sketchfront.template.json: theme.baseBackground must be "light" or "dark".');
      }
    } else if (!colorKeys.has(key) || typeof value !== 'string' || !hexColor.test(value)) {
      throw new Error(`sketchfront.template.json: theme.${key} must name a supported color and use a hex value such as "#315C4C".`);
    }
  }
  return theme;
}

/** The selected package, or null for the starter's own components. */
export function selectedTemplate() {
  const config = readConfig();
  const selection = process.env.SKETCHFRONT_TEMPLATE || config.template || 'default';
  if (typeof selection !== 'string' || !selection.trim()) {
    throw new Error('Select "default", a local template directory, or an installed template package.');
  }
  return selection === 'default' ? null : readTemplate(selection);
}
