import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const THEME_FILE_NAME = 'one-dark-vivid-nights-color-theme.json';
export const OLED_THEME_FILE_NAME = 'one-dark-vivid-nights-oled-color-theme.json';

/** Absolute path of the tracked generated theme artifact. */
export function themeFilePath(variant: 'base' | 'oled' = 'base'): string {
  return join(
    dirname(fileURLToPath(import.meta.url)),
    '..',
    'themes',
    variant === 'oled' ? OLED_THEME_FILE_NAME : THEME_FILE_NAME,
  );
}
