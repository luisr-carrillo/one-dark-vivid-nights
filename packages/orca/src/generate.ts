import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { appThemePath, terminalThemePath } from './files.ts';
import { renderAppTheme, renderTerminalTheme } from './generated.ts';

for (const [path, content] of [
  [appThemePath, renderAppTheme()],
  [terminalThemePath, renderTerminalTheme()],
] as const) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log(`wrote ${path}`);
}
