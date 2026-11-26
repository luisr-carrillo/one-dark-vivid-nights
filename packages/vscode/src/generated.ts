import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import {
  assertValidTheme,
  isHexColor,
  oledPalette,
  oneDarkVividNights as theme,
} from '@one-dark-vivid-nights/core';
import { renderThemeDocument } from './render.ts';
import { createThemeDocument } from './theme-document.ts';
import { OLED_THEME_FILE_NAME, THEME_FILE_NAME, themeFilePath } from './theme-file.ts';

/** Renders the one platform artifact after validating the shared core contract. */
export function renderGeneratedTheme(variant: 'base' | 'oled' = 'base'): string {
  assertValidTheme(theme);
  if (variant === 'oled') {
    for (const [role, color] of Object.entries(oledPalette)) {
      if (!isHexColor(color)) throw new Error(`Invalid OLED palette color ${role}: ${color}`);
    }
  }
  return renderThemeDocument(createThemeDocument(variant));
}

/** Rejects missing, stale, or unexpected files in the generated theme directory. */
export function assertGeneratedThemeCurrent(target = themeFilePath()): void {
  const directory = dirname(target);

  if (!existsSync(target)) {
    throw new Error(`Missing generated theme: ${target}`);
  }

  const entries = readdirSync(directory).toSorted();
  const expectedEntries = [THEME_FILE_NAME, OLED_THEME_FILE_NAME].toSorted();
  if (entries.some((entry) => !expectedEntries.includes(entry))) {
    throw new Error(`Unexpected generated theme entries: ${entries.join(', ')}`);
  }

  for (const [variant, filename] of [
    ['base', THEME_FILE_NAME],
    ['oled', OLED_THEME_FILE_NAME],
  ] as const) {
    const file = variant === 'base' ? target : join(directory, filename);
    if (!existsSync(file)) {
      throw new Error(`Missing generated theme: ${file}`);
    }
    if (readFileSync(file, 'utf8') !== renderGeneratedTheme(variant)) {
      throw new Error(
        `Generated theme is stale: ${file}; run \`pnpm generate\` and commit the result`,
      );
    }
  }
}
