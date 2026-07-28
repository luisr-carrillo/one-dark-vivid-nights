import { writeFileSync } from 'node:fs';
import { renderGeneratedTheme } from './generated.ts';
import { themeFilePath } from './theme-file.ts';

writeFileSync(themeFilePath(), renderGeneratedTheme());
console.log(`wrote ${themeFilePath()}`);
