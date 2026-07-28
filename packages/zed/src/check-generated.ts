import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname } from 'node:path';
import { renderGeneratedTheme } from './generated.ts';
import { THEME_FILE_NAME, themeFilePath } from './theme-file.ts';

/** Rejects missing, stale, malformed, or unexpected files in the generated theme directory. */
export function assertGeneratedThemeCurrent(target = themeFilePath()): void {
  const directory = dirname(target);

  if (!existsSync(target)) {
    throw new Error(`Missing generated theme: ${target}`);
  }

  const stat = statSync(target);
  if (!stat.isFile()) {
    throw new Error(`Generated theme path is not a file: ${target}`);
  }

  const entries = readdirSync(directory);
  if (entries.length !== 1 || entries[0] !== THEME_FILE_NAME) {
    throw new Error(`Unexpected generated theme entries: ${entries.join(', ')}`);
  }

  const actual = readFileSync(target, 'utf8');
  try {
    JSON.parse(actual);
  } catch {
    throw new Error(`Generated theme file is malformed: ${target}`);
  }

  const expected = renderGeneratedTheme();
  if (actual !== expected) {
    throw new Error('Generated theme is stale; run `pnpm generate` and commit the result');
  }
}
