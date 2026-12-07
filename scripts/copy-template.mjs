import { copyFileSync, existsSync, mkdirSync, realpathSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { readTemplate } from './template-selection.mjs';

// Copy a template package (a project directory or an installed package) to a new directory, to edit its source.
// Select the copy in sketchfront.template.json; give it a new "name" in its package.json before you publish it.

const [selection, destination] = process.argv.slice(2);
if (!selection || !destination) {
  console.error('Usage: npm run template:copy -- <local directory or package name> <new directory>');
  process.exit(1);
}

const { folder, manifest } = readTemplate(selection);
const target = path.resolve(destination);
if (existsSync(target)) throw new Error(`Destination already exists: ${target}`);

// Use npm's package file list so the copied template matches what a package consumer gets.
const npm = process.env.npm_execpath;
const args = ['pack', '--dry-run', '--json', '--ignore-scripts', folder];
const [packed] = JSON.parse(execFileSync(npm ? process.execPath : 'npm', npm ? [npm, ...args] : args, { encoding: 'utf8' }));

const parent = path.dirname(target);
mkdirSync(parent, { recursive: true });
const resolvedTarget = path.join(realpathSync(parent), path.basename(target));
if (resolvedTarget.startsWith(realpathSync(folder) + path.sep)) {
  throw new Error('Choose a destination outside the source template directory.');
}
mkdirSync(target);
for (const file of packed.files) {
  const output = path.join(target, file.path);
  mkdirSync(path.dirname(output), { recursive: true });
  copyFileSync(path.join(folder, file.path), output);
}
console.log(`Copied ${manifest.name}@${manifest.version} to ${target}`);
