import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const THEME_FILE_NAME = 'one-dark-vivid-nights-color-theme.json';

/** Absolute path of the tracked generated theme artifact. */
export function themeFilePath(): string {
  return join(dirname(fileURLToPath(import.meta.url)), '..', 'themes', THEME_FILE_NAME);
}
