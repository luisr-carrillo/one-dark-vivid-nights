import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import {
  assertValidTheme,
  collectLeaves,
  isHexColor,
  oneDarkVividNights as theme,
  zincWorkbench,
} from '@one-dark-vivid-nights/core';
import { renderThemeDocument } from './render.ts';
import { createThemeDocument } from './theme-document.ts';
import { themeFilePath } from './theme-file.ts';

/** Renders the one platform artifact after validating the shared core contract. */
export function renderGeneratedTheme(): string {
  assertValidTheme(theme);
  for (const { path, value } of collectLeaves(zincWorkbench)) {
    if (!isHexColor(value)) throw new Error(`Invalid Zinc workbench color at ${path}: ${value}`);
  }
  return renderThemeDocument(createThemeDocument());
}

/** Rejects missing, stale, or unexpected files in the generated theme directory. */
export function assertGeneratedThemeCurrent(target = themeFilePath()): void {
  const directory = dirname(target);

  if (!existsSync(target)) {
    throw new Error(`Missing generated theme: ${target}`);
  }

  const entries = readdirSync(directory).toSorted();
  if (entries.length !== 1 || entries[0] !== basename(target)) {
    throw new Error(`Unexpected generated theme entries: ${entries.join(', ')}`);
  }

  if (readFileSync(target, 'utf8') !== renderGeneratedTheme()) {
    throw new Error(
      `Generated theme is stale: ${target}; run \`pnpm generate\` and commit the result`,
    );
  }
}
