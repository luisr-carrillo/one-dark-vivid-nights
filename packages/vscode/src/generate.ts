import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { renderGeneratedTheme } from './generated.ts';
import { themeFilePath } from './theme-file.ts';

const target = themeFilePath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, renderGeneratedTheme());
console.log(`wrote ${target}`);
