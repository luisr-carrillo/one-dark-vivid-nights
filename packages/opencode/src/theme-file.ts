import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const THEME_FILE_NAME = 'one-dark-vivid-nights.json';

export function themeDirectoryPath(): string {
  return join(dirname(fileURLToPath(import.meta.url)), '..', 'themes');
}

/** Absolute path of the one tracked generated OpenCode TUI theme. */
export function themeFilePath(): string {
  return join(themeDirectoryPath(), THEME_FILE_NAME);
}
