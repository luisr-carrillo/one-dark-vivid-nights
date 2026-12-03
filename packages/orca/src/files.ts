import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const pluginDirectory = join(dirname(fileURLToPath(import.meta.url)), '..', 'plugin');
export const appThemePath = join(pluginDirectory, 'themes', 'one-dark-vivid-nights.json');
export const terminalThemePath = join(pluginDirectory, 'terminal', 'one-dark-vivid-nights.json');
