import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { appThemePath, terminalThemePath } from './files.ts';
import { renderAppTheme, renderTerminalTheme } from './generated.ts';

export function assertGeneratedThemesCurrent(): void {
  for (const [path, expected] of [
    [appThemePath, renderAppTheme()],
    [terminalThemePath, renderTerminalTheme()],
  ] as const) {
    if (!existsSync(path)) throw new Error(`Missing generated Orca theme: ${path}`);
    const entries = readdirSync(dirname(path));
    if (entries.length !== 1 || entries[0] !== basename(path)) {
      throw new Error(`Unexpected Orca theme directory entries: ${entries.join(', ')}`);
    }
    if (readFileSync(path, 'utf8') !== expected) {
      throw new Error(`Stale Orca theme: ${path}. Run pnpm generate.`);
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  assertGeneratedThemesCurrent();
  console.log('Orca generated themes are current');
}
