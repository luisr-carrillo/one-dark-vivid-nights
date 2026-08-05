import { mkdirSync, writeFileSync } from 'node:fs';
import { renderGeneratedTheme } from './generated.ts';
import { themeDirectoryPath, themeFilePath } from './theme-file.ts';

mkdirSync(themeDirectoryPath(), { recursive: true });
writeFileSync(themeFilePath(), renderGeneratedTheme());
console.log(`wrote ${themeFilePath()}`);
