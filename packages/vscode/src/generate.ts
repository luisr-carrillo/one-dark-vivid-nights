import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { renderGeneratedTheme } from './generated.ts';
import { themeFilePath } from './theme-file.ts';

for (const variant of ['base', 'oled'] as const) {
  const target = themeFilePath(variant);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, renderGeneratedTheme(variant));
  console.log(`wrote ${target}`);
}
