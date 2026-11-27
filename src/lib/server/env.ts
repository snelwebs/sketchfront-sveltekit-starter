/**
 * The build's settings: environment variables (on a host), else .env.local / .env (local work). Astro gives build code
 * only the host's environment in process.env, so the files are read here, as `npm run fetch` reads them. Server only.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

let fileValues: Record<string, string> | null = null;

function fromFiles(): Record<string, string> {
  if (fileValues) return fileValues;
  fileValues = {};
  for (const name of ['.env', '.env.local']) {
    const file = path.resolve(process.cwd(), name);
    if (!existsSync(file)) continue;
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (match?.[1]) fileValues[match[1]] = (match[2] ?? '').replace(/^(['"])(.*)\1$/, '$2');
    }
  }
  return fileValues;
}

/** A setting, "" when it is not set. */
export function env(name: string): string {
  return (process.env[name] || fromFiles()[name] || '').trim();
}
