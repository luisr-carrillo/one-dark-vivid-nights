import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { assertValidTheme, oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import { renderThemeDocument } from './render.ts';
import { createThemeDocument } from './theme-document.ts';
import { THEME_FILE_NAME, themeFilePath } from './theme-file.ts';

/** Renders the one platform artifact after validating the shared core contract. */
export function renderGeneratedTheme(): string {
  assertValidTheme(theme);
  return renderThemeDocument(createThemeDocument());
}

/** Rejects missing, stale, or unexpected files in the generated theme directory. */
export function assertGeneratedThemeCurrent(target = themeFilePath()): void {
  const directory = dirname(target);

  if (!existsSync(target)) {
    throw new Error(`Missing generated theme: ${target}`);
  }

  const entries = readdirSync(directory);
  if (entries.length !== 1 || entries[0] !== THEME_FILE_NAME) {
    throw new Error(`Unexpected generated theme entries: ${entries.join(', ')}`);
  }

  const actual = readFileSync(target, 'utf8');
  const expected = renderGeneratedTheme();
  if (actual !== expected) {
    throw new Error('Generated theme is stale; run `pnpm generate` and commit the result');
  }
}
