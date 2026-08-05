import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderGeneratedTheme } from './generated.ts';
import { assertThemeDocument } from './theme-contract.ts';
import { THEME_FILE_NAME, themeFilePath } from './theme-file.ts';

/** Rejects missing, malformed, stale, or unexpected generated output. */
export function assertGeneratedThemeCurrent(target = themeFilePath()): void {
  const directory = dirname(target);
  if (!existsSync(target)) throw new Error(`Missing generated theme: ${target}`);
  if (!statSync(target).isFile()) throw new Error(`Generated theme path is not a file: ${target}`);

  const entries = readdirSync(directory).toSorted();
  if (entries.length !== 1 || entries[0] !== THEME_FILE_NAME) {
    throw new Error(`Unexpected generated theme entries: ${entries.join(', ')}`);
  }

  const actual = readFileSync(target, 'utf8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(actual);
  } catch {
    throw new Error(`Generated theme file is malformed: ${target}`);
  }
  assertThemeDocument(parsed);

  if (actual !== renderGeneratedTheme()) {
    throw new Error('Generated theme is stale; run `pnpm generate` and commit the result');
  }
}

function main(): void {
  assertGeneratedThemeCurrent();
  console.log(`checked generated OpenCode TUI theme: ${themeFilePath()}`);
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
